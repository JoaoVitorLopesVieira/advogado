import {Compass, Eye, ShieldCheck, User} from 'lucide-react';
import {motion} from 'motion/react';
import {DIFFERENTIALS, type DifferentialItem} from '../data/legalData';
import {TiltCard3D} from './TiltCard3D';

function renderDifferentialIcon(name: DifferentialItem['iconName']) {
  const cls = 'h-6 w-6 text-[#F2D98A]';
  switch (name) {
    case 'user':
      return <User className={cls} aria-hidden="true" />;
    case 'eye':
      return <Eye className={cls} aria-hidden="true" />;
    case 'shieldCheck':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
  }
}

export function DifferentialsSection() {
  return (
    <section
      id="diferenciais"
      className="relative z-10 border-t border-[#D6B45B]/15 bg-[#080808]/95 py-20 sm:py-24 lg:py-28"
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
            Princípios de Atuação
          </p>
          <h2
            className="mt-3 font-display font-semibold tracking-tight text-[#F4F1E9] text-balance"
            style={{fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)', lineHeight: 1.14}}
          >
            O que valoriza um atendimento jurídico de qualidade?
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIALS.map((item, idx) => (
            <motion.div
              key={item.index}
              initial={{opacity: 0, y: 22}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <TiltCard3D className="h-full p-7">
                <div className="flex h-full flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between">
                      {/* 3D Layered Medallion */}
                      <div className="relative flex h-13 w-13 items-center justify-center rounded-xl border border-[#D6B45B]/40 bg-gradient-to-b from-[#211c12] to-[#0b0b0b] shadow-[inset_0_1px_0_rgba(242,217,138,0.3),0_12px_20px_-10px_rgba(214,180,91,0.28)]">
                        {renderDifferentialIcon(item.iconName)}
                      </div>
                      <span className="font-display text-3xl font-semibold text-[#D6B45B]/45 tabular-nums">
                        {item.index}
                      </span>
                    </div>

                    <h3 className="mt-7 font-display text-2xl font-semibold text-[#F4F1E9]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#AAA6A0]">
                      {item.description}
                    </p>
                  </div>

                  <div className="h-px w-12 bg-gradient-to-r from-[#D6B45B]/70 to-transparent" />
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
