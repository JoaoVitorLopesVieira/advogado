import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import net from 'node:net';
import path from 'node:path';
import dotenv from 'dotenv';
import express, {type Request, type Response} from 'express';

dotenv.config();

const PORT = 3000;
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const INQUIRIES_FILE = path.resolve(DATA_DIR, 'inquiries.ndjson');

interface ContactPayload {
  name: string;
  phone: string;
  subject: string;
  message: string;
  privacyAccepted: boolean;
}

function isPrivateOrLoopbackHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (lower === 'localhost' || lower.endsWith('.local') || lower === '::1') {
    return true;
  }
  const ipVersion = net.isIP(lower);
  if (ipVersion === 4) {
    const parts = lower.split('.').map(Number);
    const [a, b] = parts;
    if (a === 10 || a === 127 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
  }
  if (ipVersion === 6) {
    if (lower === '::1' || lower.startsWith('fc') || lower.startsWith('fd') || lower.startsWith('fe80')) {
      return true;
    }
  }
  return false;
}

function validateContactPayload(body: unknown): {valid: true; data: ContactPayload} | {valid: false; error: string} {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {valid: false, error: 'Dados do formulário inválidos.'};
  }
  const raw = body as Record<string, unknown>;
  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const phone = typeof raw.phone === 'string' ? raw.phone.trim() : '';
  const subject = typeof raw.subject === 'string' ? raw.subject.trim() : '';
  const message = typeof raw.message === 'string' ? raw.message.trim() : '';
  const privacyAccepted = raw.privacyAccepted === true;

  if (name.length < 3 || name.length > 120) {
    return {valid: false, error: 'Informe seu nome completo (entre 3 e 120 caracteres).'};
  }
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 11) {
    return {valid: false, error: 'Informe um telefone ou WhatsApp válido com DDD.'};
  }
  if (subject.length < 2 || subject.length > 120) {
    return {valid: false, error: 'Selecione ou informe o assunto do atendimento.'};
  }
  if (message.length < 10 || message.length > 2000) {
    return {valid: false, error: 'Descreva brevemente sua situação (mínimo de 10 caracteres).'};
  }
  if (!privacyAccepted) {
    return {valid: false, error: 'É necessário concordar com a Política de Privacidade.'};
  }

  return {
    valid: true,
    data: {name, phone, subject, message, privacyAccepted},
  };
}

async function persistInquiry(entry: Record<string, unknown>): Promise<void> {
  if (!INQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Caminho de armazenamento inválido.');
  }
  await fs.mkdir(DATA_DIR, {recursive: true});
  await fs.appendFile(INQUIRIES_FILE, `${JSON.stringify(entry)}\n`, 'utf8');
}

async function forwardWebhookIfConfigured(entry: Record<string, unknown>): Promise<void> {
  const webhookRaw = (process.env.CONTACT_WEBHOOK_URL || '').trim();
  if (!webhookRaw) return;

  let parsed: URL;
  try {
    parsed = new URL(webhookRaw);
  } catch {
    return;
  }
  if (parsed.protocol !== 'https:' || isPrivateOrLoopbackHost(parsed.hostname)) {
    return;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    await fetch(parsed.toString(), {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(entry),
      signal: controller.signal,
    });
  } catch {
    // Non-blocking forward; primary persistence already succeeded.
  } finally {
    clearTimeout(timeout);
  }
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({limit: '16kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({status: 'ok'});
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const validation = validateContactPayload(req.body);
    if (!validation.valid) {
      res.status(400).json({success: false, error: validation.error});
      return;
    }

    const now = new Date();
    const dateStamp = now.toISOString().slice(0, 10).replace(/-/g, '');
    const code = crypto.randomBytes(2).toString('hex').toUpperCase();
    const protocol = `GFM-${dateStamp}-${code}`;
    const receivedAt = now.toISOString();

    const record = {
      protocol,
      name: validation.data.name,
      phone: validation.data.phone,
      subject: validation.data.subject,
      message: validation.data.message,
      receivedAt,
    };

    try {
      await persistInquiry(record);
      await forwardWebhookIfConfigured(record);

      res.status(201).json({
        success: true,
        protocol,
        receivedAt,
        message: 'Sua solicitação foi registrada com sucesso.',
      });
    } catch {
      res.status(500).json({
        success: false,
        error: 'Não foi possível registrar sua solicitação no momento. Tente novamente ou utilize o WhatsApp.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distDir, {maxAge: '1d'}));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
