import {ShieldCheck, X} from 'lucide-react';
import {useEffect} from 'react';
import {OFFICE_INFO} from '../data/legalData';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({open, onClose}: PrivacyModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div
        className="surface-obsidian max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#D6B45B]/15 pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D6B45B]/35 bg-[#080808]">
              <ShieldCheck className="h-5 w-5 text-[#F2D98A]" aria-hidden="true" />
            </span>
            <div>
              <h2 id="privacy-modal-title" className="font-display text-2xl font-semibold text-[#F4F1E9]">
                Política de Privacidade e Proteção de Dados
              </h2>
              <p className="text-xs text-[#AAA6A0] tabular-nums">
                {OFFICE_INFO.lawyerName} · {OFFICE_INFO.oab}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar política de privacidade"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D6B45B]/20 text-[#AAA6A0] transition-colors hover:border-[#D6B45B]/60 hover:text-[#F4F1E9]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#AAA6A0]">
          <p>
            Em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 – LGPD)
            e com o Código de Ética e Disciplina da Ordem dos Advogados do Brasil, os dados
            informados no formulário de contato (nome, telefone, assunto e mensagem) são utilizados
            exclusivamente para triagem inicial e resposta à sua solicitação de atendimento.
          </p>
          <p>
            O envio de mensagens por este site possui caráter preliminar e informativo, não
            configurando automaticamente contratação de serviços advocatícios nem vínculo
            contratual antes de análise específica e formalização adequada.
          </p>
          <p>
            As informações compartilhadas são tratadas sob sigilo profissional e não são
            comercializadas ou compartilhadas com terceiros para fins publicitários. O titular pode
            solicitar esclarecimentos ou exclusão dos dados de contato diretamente pelos canais
            oficiais informados nesta página.
          </p>
        </div>

        <div className="mt-6 flex justify-end border-t border-[#D6B45B]/15 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="btn-gold-3d rounded-xl px-6 py-2.5 text-xs font-semibold"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
