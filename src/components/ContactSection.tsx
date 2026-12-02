import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  Loader2,
  MessageCircle,
  Send,
} from 'lucide-react';
import {motion} from 'motion/react';
import {type ChangeEvent, type FormEvent, useEffect, useState} from 'react';
import {OFFICE_INFO, PRACTICE_AREAS} from '../data/legalData';
import {TiltCard3D} from './TiltCard3D';

interface ContactSectionProps {
  selectedSubject: string;
  onOpenPrivacy: () => void;
}

interface SubmissionReceipt {
  protocol: string;
  receivedAt: string;
  name: string;
  subject: string;
}

function formatBrazilianPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function ContactSection({selectedSubject, onOpenPrivacy}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(selectedSubject || PRACTICE_AREAS[0].subjectValue);
  const [message, setMessage] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    if (selectedSubject) {
      setSubject(selectedSubject);
    }
  }, [selectedSubject]);

  const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPhone(formatBrazilianPhone(e.target.value));
  };

  const validateClient = (): string | null => {
    if (name.trim().length < 3) {
      return 'Informe seu nome completo (mínimo de 3 caracteres).';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 11) {
      return 'Informe um telefone ou WhatsApp válido com DDD.';
    }
    if (!subject.trim()) {
      return 'Selecione o assunto do atendimento.';
    }
    if (message.trim().length < 10) {
      return 'Descreva brevemente sua necessidade (mínimo de 10 caracteres).';
    }
    if (!privacyAccepted) {
      return 'Concorde com a Política de Privacidade para enviar sua mensagem.';
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const clientError = validateClient();
    if (clientError) {
      setErrorMsg(clientError);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          subject: subject.trim(),
          message: message.trim(),
          privacyAccepted,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        setErrorMsg(
          data.error || 'Não foi possível enviar sua solicitação. Tente novamente em instantes.',
        );
        return;
      }

      setReceipt({
        protocol: data.protocol,
        receivedAt: data.receivedAt,
        name: name.trim(),
        subject: subject.trim(),
      });
      setName('');
      setPhone('');
      setMessage('');
      setPrivacyAccepted(false);
    } catch {
      setErrorMsg(
        'Erro de conexão ao registrar o atendimento. Você pode falar diretamente pelo WhatsApp.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDirectPrefill = receipt
    ? `${OFFICE_INFO.whatsappUrl}?text=${encodeURIComponent(
        `Olá, Dr. Guilherme. Registrei o protocolo ${receipt.protocol} no site sobre "${receipt.subject}" em nome de ${receipt.name}.`,
      )}`
    : OFFICE_INFO.whatsappUrl;

  return (
    <section
      id="contato"
      className="relative z-10 border-t border-[#D6B45B]/15 bg-[#101010]/95 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-3xl"
        >
          <p className="text-xs font-medium tracking-[0.2em] text-[#D6B45B] uppercase">
            Canais de Atendimento
          </p>
          <h2
            className="mt-3 font-display font-semibold tracking-tight text-[#F4F1E9] text-balance"
            style={{fontSize: 'clamp(1.9rem, 3.4vw, 3rem)', lineHeight: 1.12}}
          >
            Precisa de orientação jurídica?
          </h2>
          <p className="mt-4 text-base text-[#AAA6A0] sm:text-lg">
            Entre em contato para apresentar sua situação e conhecer as possibilidades de
            atendimento.
          </p>
        </motion.div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Channels (WhatsApp & Instagram) */}
          <div className="space-y-6 lg:col-span-5">
            <TiltCard3D className="p-7">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D6B45B]/40 bg-[#080808]">
                  <MessageCircle className="h-5 w-5 text-[#F2D98A]" aria-hidden="true" />
                </div>
                <span className="text-xs tracking-[0.15em] text-[#D6B45B] uppercase">
                  Canal Direto
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-semibold text-[#F4F1E9]">
                WhatsApp
              </h3>
              <p className="mt-1.5 text-lg font-medium text-[#F2D98A] tabular-nums">
                {OFFICE_INFO.phoneDisplay}
              </p>
              <p className="mt-2 text-sm text-[#AAA6A0]">
                Atendimento direto para agendamento e apresentação inicial da sua demanda.
              </p>

              <a
                href={OFFICE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-3d mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2D98A]"
              >
                Conversar pelo WhatsApp
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </TiltCard3D>

            <TiltCard3D className="p-7">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D6B45B]/40 bg-[#080808]">
                  <Instagram className="h-5 w-5 text-[#F2D98A]" aria-hidden="true" />
                </div>
                <span className="text-xs tracking-[0.15em] text-[#AAA6A0] uppercase">
                  Perfil Profissional
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-semibold text-[#F4F1E9]">
                Instagram
              </h3>
              <p className="mt-1.5 text-base font-medium text-[#F2D98A]">
                {OFFICE_INFO.instagramHandle}
              </p>

              <a
                href={OFFICE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold mt-6 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-medium whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45B]"
              >
                Acessar Instagram
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </TiltCard3D>
          </div>

          {/* Right Column: Full-Stack Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="surface-obsidian rounded-2xl p-7 sm:p-9">
              {receipt ? (
                <div role="status" className="py-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D6B45B]/45 bg-[#17130b]">
                    <CheckCircle2 className="h-7 w-7 text-[#F2D98A]" aria-hidden="true" />
                  </div>

                  <h3 className="mt-6 font-display text-3xl font-semibold text-[#F4F1E9]">
                    Mensagem registrada com sucesso.
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#AAA6A0]">
                    Obrigado, <span className="text-[#F4F1E9]">{receipt.name}</span>. Sua
                    solicitação referente a{' '}
                    <span className="text-[#F2D98A]">{receipt.subject}</span> foi recebida pelo
                    sistema do escritório.
                  </p>

                  <div className="mt-6 grid gap-4 rounded-xl border border-[#D6B45B]/20 bg-[#080808] p-5 sm:grid-cols-2">
                    <div>
                      <p className="text-xs tracking-[0.14em] text-[#AAA6A0] uppercase">
                        Protocolo
                      </p>
                      <p className="mt-1 font-mono text-base font-semibold text-[#F2D98A] tabular-nums">
                        {receipt.protocol}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs tracking-[0.14em] text-[#AAA6A0] uppercase">
                        Registro
                      </p>
                      <p className="mt-1 text-sm text-[#F4F1E9] tabular-nums">
                        {new Date(receipt.receivedAt).toLocaleString('pt-BR')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={whatsappDirectPrefill}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold-3d inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Enviar protocolo no WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="btn-outline-gold inline-flex min-h-[46px] items-center justify-center rounded-xl px-5 py-3 text-sm font-medium whitespace-nowrap"
                    >
                      Enviar nova mensagem
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#F4F1E9] sm:text-3xl">
                      Solicitação de Atendimento
                    </h3>
                    <p className="mt-1.5 text-sm text-[#AAA6A0]">
                      Preencha os dados abaixo para registrar seu contato com segurança.
                    </p>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border border-red-400/35 bg-red-950/30 p-4 text-sm text-red-200"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium tracking-wider text-[#F4F1E9] uppercase"
                      >
                        Nome completo
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        maxLength={120}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Seu nome"
                        className="mt-2 w-full rounded-xl border border-[#D6B45B]/25 bg-[#080808] px-4 py-3 text-sm text-[#F4F1E9] placeholder:text-[#AAA6A0]/50 transition-colors focus:border-[#D6B45B] focus:outline-none focus:ring-1 focus:ring-[#D6B45B]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium tracking-wider text-[#F4F1E9] uppercase"
                      >
                        Telefone / WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={phone}
                        onChange={handlePhoneChange}
                        placeholder="(38) 99999-9999"
                        className="mt-2 w-full rounded-xl border border-[#D6B45B]/25 bg-[#080808] px-4 py-3 text-sm text-[#F4F1E9] tabular-nums placeholder:text-[#AAA6A0]/50 transition-colors focus:border-[#D6B45B] focus:outline-none focus:ring-1 focus:ring-[#D6B45B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium tracking-wider text-[#F4F1E9] uppercase"
                    >
                      Assunto
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#D6B45B]/25 bg-[#080808] px-4 py-3 text-sm text-[#F4F1E9] transition-colors focus:border-[#D6B45B] focus:outline-none focus:ring-1 focus:ring-[#D6B45B]"
                    >
                      {PRACTICE_AREAS.map((area) => (
                        <option key={area.id} value={area.subjectValue} className="bg-[#101010]">
                          {area.subjectValue}
                        </option>
                      ))}
                      <option value="Outros Assuntos Jurídicos" className="bg-[#101010]">
                        Outros Assuntos Jurídicos
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium tracking-wider text-[#F4F1E9] uppercase"
                    >
                      Mensagem
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      maxLength={2000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Descreva brevemente sua dúvida ou necessidade para análise inicial..."
                      className="mt-2 w-full resize-y rounded-xl border border-[#D6B45B]/25 bg-[#080808] px-4 py-3 text-sm text-[#F4F1E9] placeholder:text-[#AAA6A0]/50 transition-colors focus:border-[#D6B45B] focus:outline-none focus:ring-1 focus:ring-[#D6B45B]"
                    />
                  </div>

                  <div className="flex items-start gap-3 pt-1">
                    <input
                      id="contact-privacy"
                      type="checkbox"
                      checked={privacyAccepted}
                      onChange={(e) => setPrivacyAccepted(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-[#D6B45B]/40 bg-[#080808] accent-[#D6B45B] focus:ring-[#D6B45B]"
                    />
                    <label htmlFor="contact-privacy" className="text-xs leading-relaxed text-[#AAA6A0]">
                      Concordo com o tratamento dos meus dados exclusivamente para retorno sobre este
                      contato, nos termos da{' '}
                      <button
                        type="button"
                        onClick={onOpenPrivacy}
                        className="font-medium text-[#F2D98A] underline underline-offset-2 hover:text-[#D6B45B]"
                      >
                        Política de Privacidade e LGPD
                      </button>
                      .
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-gold-3d flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2D98A]"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Registrando envio...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Enviar mensagem
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
