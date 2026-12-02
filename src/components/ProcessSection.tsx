import {motion} from 'motion/react';
import {PROCESS_STEPS} from '../data/legalData';

export function ProcessSection() {
  return (
    <section
      id="como-funciona"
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
            Fluxo de Atendimento
          </p>
          <h2
            className="mt-3 font-display font-semibold tracking-tight text-[#F4F1E9] text-balance"
            style={{fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)', lineHeight: 1.14}}
          >
            Como funciona o atendimento.
          </h2>
        </motion.div>

        <div className="relative mt-14">
          {/* Desktop Connecting Brushed-Gold Timeline Rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-[#D6B45B]/20 via-[#F2D98A]/65 to-[#D6B45B]/20 lg:block"
          />

          {/* Mobile Vertical Connecting Gold Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-8 left-7 top-8 w-px bg-gradient-to-b from-[#D6B45B]/50 via-[#F2D98A]/45 to-[#D6B45B]/20 lg:hidden"
          />

          <div className="grid gap-8 lg:grid-cols-4 lg:gap-6">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex gap-5 lg:flex-col lg:gap-6"
              >
                {/* Step Node */}
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#D6B45B]/55 bg-[#080808] shadow-[0_0_0_6px_#101010,inset_0_1px_0_rgba(242,217,138,0.3)]">
                  <span className="font-display text-lg font-semibold text-[#F2D98A] tabular-nums">
                    {step.number}
                  </span>
                </div>

                {/* Step Content Card */}
                <div className="surface-obsidian flex-1 rounded-2xl p-6">
                  <h3 className="font-display text-2xl font-semibold text-[#F4F1E9]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#AAA6A0]">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
