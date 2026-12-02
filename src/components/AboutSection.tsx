import {Scale} from 'lucide-react';
import {motion, useScroll, useTransform} from 'motion/react';
import {useRef, useState} from 'react';
import {GENERATED_ASSETS, OFFICE_INFO} from '../data/legalData';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [imgError, setImgError] = useState(false);

  const {scrollYProgress} = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageParallax = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section
      id="sobre"
      ref={sectionRef}
      className="relative z-10 border-t border-[#D6B45B]/15 bg-[#101010]/95 py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle architectural geometric scale linework in background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.04]"
      >
        <svg viewBox="0 0 400 400" className="h-[420px] w-[420px] text-[#D6B45B]" fill="none">
          <circle cx="200" cy="200" r="160" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="200" r="110" stroke="currentColor" strokeWidth="1" />
          <path d="M200 30v340M80 120h240" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Architectural Editorial Photograph with Parallax */}
          <motion.div
            initial={{opacity: 0, x: -20}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-2xl border border-[#D6B45B]/25 bg-[#080808] p-2 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.9)] sm:min-h-[460px]">
              <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#080808]">
                <motion.div style={{y: imageParallax}} className="h-[108%] w-full -mt-[4%]">
                  {!imgError ? (
                    <img
                      src={GENERATED_ASSETS.aboutLibrary}
                      alt="Biblioteca jurídica executiva em madeira escura e iluminação dourada"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#17130d] to-[#080808] p-8 text-center">
                      <Scale className="h-14 w-14 text-[#D6B45B]/80" aria-hidden="true" />
                      <p className="mt-4 font-display text-2xl text-[#F4F1E9]">
                        {OFFICE_INFO.oab}
                      </p>
                    </div>
                  )}
                </motion.div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-[#080808]/25"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-lg border border-[#D6B45B]/20"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Institutional Narrative */}
          <motion.div
            initial={{opacity: 0, x: 20}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-xs font-medium tracking-[0.2em] text-[#D6B45B] uppercase">
              Conheça o Profissional
            </p>

            <h2
              className="mt-3 font-display font-semibold tracking-tight text-[#F4F1E9] text-balance"
              style={{fontSize: 'clamp(2rem, 3.5vw, 3.1rem)', lineHeight: 1.12}}
            >
              {OFFICE_INFO.lawyerName}
            </h2>

            <p className="mt-3 text-sm font-medium tracking-wide text-[#F2D98A] tabular-nums">
              Inscrição Profissional · {OFFICE_INFO.oab} · {OFFICE_INFO.city},{' '}
              {OFFICE_INFO.stateFull}
            </p>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-[#AAA6A0]">
              <p>
                Advogado com registro profissional na Ordem dos Advogados do Brasil, Seção de
                Minas Gerais, sob o nº <strong className="font-semibold text-[#F4F1E9] tabular-nums">{OFFICE_INFO.oab}</strong>.
              </p>
              <p>
                Com atuação profissional vinculada à região de Buritis, Minas Gerais, desenvolve
                atividades jurídicas em diferentes demandas, com atenção à análise de cada caso e às
                particularidades de cada cliente.
              </p>
              <p>
                Seu trabalho é conduzido com foco na responsabilidade profissional, na transparência
                e na busca de soluções juridicamente fundamentadas.
              </p>
            </div>

            {/* Clean Hairline Institutional Summary */}
            <div className="mt-10 grid gap-6 border-t border-[#D6B45B]/20 pt-8 sm:grid-cols-3">
              <div>
                <p className="text-xs tracking-[0.14em] text-[#AAA6A0] uppercase">Registro</p>
                <p className="mt-1.5 font-display text-xl font-semibold text-[#F2D98A] tabular-nums">
                  {OFFICE_INFO.oab}
                </p>
              </div>
              <div>
                <p className="text-xs tracking-[0.14em] text-[#AAA6A0] uppercase">Atuação</p>
                <p className="mt-1.5 font-display text-xl font-semibold text-[#F4F1E9]">
                  Buritis e Região
                </p>
              </div>
              <div>
                <p className="text-xs tracking-[0.14em] text-[#AAA6A0] uppercase">Compromisso</p>
                <p className="mt-1.5 font-display text-xl font-semibold text-[#F4F1E9]">
                  Ética e Clareza
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
