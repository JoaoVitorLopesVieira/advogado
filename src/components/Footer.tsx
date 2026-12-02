import {OFFICE_INFO} from '../data/legalData';

interface FooterProps {
  onOpenPrivacy: () => void;
}

export function Footer({onOpenPrivacy}: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-[#D6B45B]/20 bg-[#080808] py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div>
            <p className="font-display text-2xl font-semibold tracking-wide text-[#F4F1E9]">
              GUILHERME FREITAS MACHADO
            </p>
            <p className="mt-1 text-xs font-medium tracking-[0.22em] text-[#D6B45B] uppercase">
              ADVOCACIA
            </p>
            <p className="mt-4 text-sm text-[#AAA6A0] tabular-nums">{OFFICE_INFO.oab}</p>
            <p className="mt-1 text-sm text-[#AAA6A0]">
              {OFFICE_INFO.city} – {OFFICE_INFO.stateFull}
            </p>
          </div>

          <nav aria-label="Links do rodapé" className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <a href="#inicio" className="text-[#AAA6A0] transition-colors hover:text-[#F2D98A]">
              Início
            </a>
            <a href="#sobre" className="text-[#AAA6A0] transition-colors hover:text-[#F2D98A]">
              Sobre
            </a>
            <a href="#atuacao" className="text-[#AAA6A0] transition-colors hover:text-[#F2D98A]">
              Atuação
            </a>
            <a href="#contato" className="text-[#AAA6A0] transition-colors hover:text-[#F2D98A]">
              Contato
            </a>
            <a
              href={OFFICE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#AAA6A0] transition-colors hover:text-[#F2D98A]"
            >
              Instagram
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#D6B45B]/12 pt-7 text-xs text-[#AAA6A0]/80 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {OFFICE_INFO.lawyerName} · {OFFICE_INFO.oab}. Página de
            caráter informativo em observância ao Código de Ética da OAB.
          </p>

          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-left text-xs font-medium text-[#D6B45B] underline underline-offset-4 transition-colors hover:text-[#F2D98A] sm:text-right"
          >
            Política de Privacidade e Proteção de Dados (LGPD)
          </button>
        </div>
      </div>
    </footer>
  );
}
