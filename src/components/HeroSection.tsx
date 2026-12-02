import {ArrowDown, ArrowUpRight, Scale} from 'lucide-react';
import {useState} from 'react';
import {GENERATED_ASSETS, OFFICE_INFO} from '../data/legalData';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="inicio"
      className="relative z-10 overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Subtle architectural radial lighting behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-25"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(214, 180, 91, 0.22) 0%, rgba(16, 16, 16, 0) 70%)',
        }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Authoritative Institutional Proposition */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.2em] text-[#D6B45B] uppercase tabular-nums">
              {OFFICE_INFO.subtitle} <span aria-hidden="true">·</span> {OFFICE_INFO.city},{' '}
              {OFFICE_INFO.stateFull} <span aria-hidden="true">·</span> {OFFICE_INFO.oab}
            </p>

            <h1
              className="mt-5 font-display font-semibold tracking-tight text-[#F4F1E9] text-balance"
              style={{
                fontSize: 'clamp(2.35rem, 4.3vw, 3.9rem)',
                lineHeight: 1.08,
              }}
            >
              Orientação jurídica com{' '}
              <span className="text-gold-gradient">responsabilidade, estratégia</span> e
              compromisso.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#AAA6A0] sm:text-lg">
              Atuação jurídica pautada pela análise cuidadosa de cada caso, transparência no
              atendimento e compromisso com a busca das soluções juridicamente adequadas.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contato"
                className="btn-gold-3d inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2D98A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
              >
                Entre em contato
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#atuacao"
                className="btn-outline-gold inline-flex min-h-[48px] items-center justify-center rounded-xl px-7 py-3.5 text-sm font-medium whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
              >
                Conheça minha atuação
              </a>
            </div>

            {/* Clean unboxed institutional anchor */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#D6B45B]/15 pt-6 text-xs text-[#AAA6A0] sm:text-sm">
              <span className="font-medium text-[#F4F1E9]">{OFFICE_INFO.lawyerName}</span>
              <span aria-hidden="true" className="text-[#D6B45B]/60">
                ·
              </span>
              <span className="tabular-nums">{OFFICE_INFO.oab}</span>
              <span aria-hidden="true" className="text-[#D6B45B]/60">
                ·
              </span>
              <span>{OFFICE_INFO.addressLine1}</span>
            </div>
          </div>

          {/* Right Column: Architectural Rounded Frame */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-2xl border border-[#D6B45B]/30 bg-[#101010] p-2 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.95)] transition-transform duration-300 hover:-translate-y-1 sm:min-h-[460px] lg:min-h-[520px]">
              <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#080808]">
                {!imgError ? (
                  <img
                    src={GENERATED_ASSETS.heroSculpture}
                    alt="Escultura da Balança da Justiça em metal dourado escovado sobre mármore preto em ambiente jurídico"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#16130d] via-[#0c0c0c] to-[#080808] p-8 text-center">
                    <Scale className="h-16 w-16 text-[#D6B45B]/80" aria-hidden="true" />
                    <p className="mt-4 font-display text-2xl text-[#F4F1E9]">
                      {OFFICE_INFO.lawyerName}
                    </p>
                    <p className="mt-1 text-xs tracking-widest text-[#D6B45B] uppercase tabular-nums">
                      {OFFICE_INFO.oab}
                    </p>
                  </div>
                )}

                {/* Measured gradient scrim for WCAG AA contrast */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/25 to-transparent"
                />

                {/* Inner subtle gold corner hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-lg border border-[#F2D98A]/15"
                />

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-xs font-medium tracking-[0.18em] text-[#D6B45B] uppercase tabular-nums">
                    {OFFICE_INFO.oab}
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold text-[#F4F1E9] sm:text-2xl">
                    {OFFICE_INFO.lawyerName}
                  </p>
                  <p className="mt-0.5 text-xs text-[#AAA6A0]">
                    {OFFICE_INFO.city} – {OFFICE_INFO.stateFull}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Scroll Guidance Cue */}
        <div className="mt-12 flex justify-center lg:mt-16">
          <a
            href="#atuacao"
            aria-label="Rolar para áreas de atuação"
            className="group inline-flex flex-col items-center gap-2 text-xs tracking-[0.18em] text-[#AAA6A0] uppercase transition-colors hover:text-[#F2D98A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45B] rounded-md px-3 py-1"
          >
            <span>Explorar atuação</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D6B45B]/30 bg-[#101010] transition-transform duration-300 group-hover:translate-y-1 group-hover:border-[#F2D98A]/70">
              <ArrowDown className="h-3.5 w-3.5 text-[#D6B45B] animate-bounce" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
