import {ArrowUpRight, Award, FileCheck2, Scale, Shield, UserCheck} from 'lucide-react';
import {motion} from 'motion/react';
import {PRACTICE_AREAS, type PracticeArea} from '../data/legalData';
import {TiltCard3D} from './TiltCard3D';

interface PracticeAreasSectionProps {
  onSelectArea: (subject: string) => void;
}

function renderAreaIcon(name: PracticeArea['iconName']) {
  const iconClass = 'h-5 w-5 text-[#F2D98A]';
  switch (name) {
    case 'shield':
      return <Shield className={iconClass} aria-hidden="true" />;
    case 'award':
      return <Award className={iconClass} aria-hidden="true" />;
    case 'fileCheck':
      return <FileCheck2 className={iconClass} aria-hidden="true" />;
    case 'userCheck':
      return <UserCheck className={iconClass} aria-hidden="true" />;
    case 'scale':
      return <Scale className={iconClass} aria-hidden="true" />;
  }
}

export function PracticeAreasSection({onSelectArea}: PracticeAreasSectionProps) {
  return (
    <section
      id="atuacao"
      className="relative z-10 border-t border-[#D6B45B]/15 bg-[#080808]/90 py-20 sm:py-24 lg:py-28"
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
            Como Podemos Ajudar
          </p>
          <h2
            className="mt-3 font-display font-semibold tracking-tight text-[#F4F1E9] text-balance"
            style={{fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)', lineHeight: 1.14}}
          >
            Atendimento jurídico para diferentes necessidades.
          </h2>
          <p className="mt-4 text-base text-[#AAA6A0] sm:text-lg">
            Conheça as possibilidades de atendimento e orientação jurídica.
          </p>
        </motion.div>

        {/* Asymmetric 5-Card 3D Bento Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {PRACTICE_AREAS.map((area, idx) => {
            const colSpanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            return (
              <motion.div
                key={area.id}
                initial={{opacity: 0, y: 22}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={colSpanClass}
              >
                <TiltCard3D
                  asButton
                  ariaLabel={`Selecionar ${area.title} para contato`}
                  onClick={() => onSelectArea(area.subjectValue)}
                  className="h-full p-7 sm:p-8"
                >
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D6B45B]/35 bg-gradient-to-br from-[#1d1911] to-[#0d0d0d] shadow-[inset_0_1px_0_rgba(242,217,138,0.25),0_8px_16px_-8px_rgba(0,0,0,0.9)] transition-transform duration-200 group-hover:scale-105">
                          {renderAreaIcon(area.iconName)}
                        </div>
                        <span className="font-display text-2xl font-semibold text-[#D6B45B]/60 tabular-nums transition-colors group-hover:text-[#F2D98A]">
                          {area.index}
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-[#F4F1E9] transition-colors group-hover:text-[#F2D98A]">
                        {area.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#AAA6A0] sm:text-base">
                        {area.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#D6B45B]/12 pt-4 text-xs font-medium tracking-wide text-[#D6B45B]">
                      <span>Solicitar orientação</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-8 text-xs leading-relaxed text-[#AAA6A0]/80">
          Conteúdo de caráter exclusivamente informativo, em conformidade com as normas éticas da
          Ordem dos Advogados do Brasil. O atendimento depende de análise individualizada de cada
          situação concreta.
        </p>
      </div>
    </section>
  );
}
