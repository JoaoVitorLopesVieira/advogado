import {Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';

const NAV_LINKS = [
  {label: 'Início', href: '#inicio'},
  {label: 'Sobre', href: '#sobre'},
  {label: 'Atuação', href: '#atuacao'},
  {label: 'Diferenciais', href: '#diferenciais'},
  {label: 'Contato', href: '#contato'},
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#080808]/95 border-b border-[#D6B45B]/20 shadow-[0_12px_32px_-16px_rgba(0,0,0,0.9)]'
          : 'bg-[#080808]/75 border-b border-[#D6B45B]/10'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-20 lg:px-8">
        {/* Zone 1: Minimalist Justice Mark + Single-Line Brand Wordmark */}
        <a
          href="#inicio"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45B] rounded-md py-1"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6B45B]/35 bg-[#101010] shadow-[inset_0_1px_0_rgba(242,217,138,0.2)]">
            <svg
              viewBox="0 0 32 32"
              className="h-5 w-5 text-[#D6B45B]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M16 5v22" />
              <path d="M11 27h10" />
              <path d="M7 10h18" />
              <path d="M7 10l-3.5 7.5a3.5 3.5 0 0 0 7 0L7 10Z" />
              <path d="M25 10l-3.5 7.5a3.5 3.5 0 0 0 7 0L25 10Z" />
            </svg>
          </span>
          <span className="font-display text-lg font-semibold tracking-wide text-[#F4F1E9] sm:text-xl whitespace-nowrap shrink-0">
            Guilherme Freitas Machado
          </span>
        </a>

        {/* Zone 2: 5 Clean Single-Line Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-[#AAA6A0] transition-colors duration-150 hover:text-[#F2D98A] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#D6B45B] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45B] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Gold Action + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contato"
            className="btn-gold-3d hidden items-center justify-center rounded-lg px-5 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 sm:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2D98A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
          >
            Fale com o advogado
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D6B45B]/25 bg-[#101010] text-[#F4F1E9] transition-colors hover:border-[#D6B45B]/60 hover:text-[#F2D98A] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45B]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#D6B45B]/15 bg-[#080808]/98 px-4 pb-6 pt-4 lg:hidden">
          <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#F4F1E9] transition-colors hover:bg-[#101010] hover:text-[#F2D98A]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={handleLinkClick}
              className="btn-gold-3d mt-3 flex min-h-[46px] items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold"
            >
              Fale com o advogado
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
