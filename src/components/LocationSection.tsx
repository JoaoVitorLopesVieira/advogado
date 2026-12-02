import {Check, Copy, ExternalLink, MapPin, Navigation} from 'lucide-react';
import {motion} from 'motion/react';
import {useState} from 'react';
import {GENERATED_ASSETS, OFFICE_INFO} from '../data/legalData';
import {TiltCard3D} from './TiltCard3D';

export function LocationSection() {
  const [copied, setCopied] = useState(false);
  const [mapMode, setMapMode] = useState<'architectural' | 'interactive'>('architectural');
  const [suiteImgError, setSuiteImgError] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(OFFICE_INFO.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="localizacao"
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
            Localização do Escritório
          </p>
          <h2
            className="mt-3 font-display font-semibold tracking-tight text-[#F4F1E9] text-balance"
            style={{fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)', lineHeight: 1.14}}
          >
            Estamos em Buritis, Minas Gerais.
          </h2>
        </motion.div>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Premium 3D Location Card */}
          <div className="lg:col-span-5">
            <TiltCard3D className="h-full p-7 sm:p-8">
              <div className="flex h-full flex-col justify-between gap-8">
                <div>
                  {/* 3D Layered Location Emblem */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D6B45B]/45 bg-gradient-to-b from-[#231d13] to-[#0a0a0a] shadow-[inset_0_1px_0_rgba(242,217,138,0.32),0_16px_28px_-12px_rgba(214,180,91,0.35)]">
                      <MapPin className="h-6 w-6 text-[#F2D98A]" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium tracking-[0.16em] text-[#D6B45B] uppercase">
                      Atendimento Presencial
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-2xl font-semibold text-[#F4F1E9] sm:text-3xl">
                    {OFFICE_INFO.lawyerName}
                  </h3>
                  <p className="mt-1 text-xs font-medium tracking-wider text-[#D6B45B] uppercase tabular-nums">
                    {OFFICE_INFO.oab}
                  </p>

                  <div className="mt-6 space-y-1.5 border-t border-[#D6B45B]/15 pt-6 text-base text-[#F4F1E9]">
                    <p className="font-medium">{OFFICE_INFO.addressLine1}</p>
                    <p className="text-[#AAA6A0]">{OFFICE_INFO.addressLine2}</p>
                    <p className="text-sm text-[#AAA6A0] tabular-nums">
                      CEP: {OFFICE_INFO.cep}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <a
                    href={OFFICE_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-3d flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2D98A]"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    Como chegar
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="btn-outline-gold flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-medium whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45B]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#F2D98A]" aria-hidden="true" />
                        Endereço copiado
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#D6B45B]" aria-hidden="true" />
                        Copiar endereço completo
                      </>
                    )}
                  </button>
                </div>
              </div>
            </TiltCard3D>
          </div>

          {/* Right: Architectural Location & Interactive Map Panel */}
          <div className="lg:col-span-7">
            <div className="surface-obsidian flex h-full min-h-[400px] flex-col overflow-hidden rounded-2xl">
              {/* Clean Segmented Toggle Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D6B45B]/15 bg-[#0c0c0c] px-5 py-3.5">
                <span className="text-xs font-medium tracking-wide text-[#AAA6A0]">
                  Centro · Buritis, MG
                </span>

                <div className="flex items-center gap-1 rounded-lg border border-[#D6B45B]/20 bg-[#080808] p-1">
                  <button
                    type="button"
                    onClick={() => setMapMode('architectural')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      mapMode === 'architectural'
                        ? 'bg-[#D6B45B] text-[#080808]'
                        : 'text-[#AAA6A0] hover:text-[#F4F1E9]'
                    }`}
                  >
                    Visão Institucional
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapMode('interactive')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      mapMode === 'interactive'
                        ? 'bg-[#D6B45B] text-[#080808]'
                        : 'text-[#AAA6A0] hover:text-[#F4F1E9]'
                    }`}
                  >
                    Mapa da Região
                  </button>
                </div>
              </div>

              <div className="relative flex-1 min-h-[340px]">
                {mapMode === 'architectural' ? (
                  <div className="relative h-full w-full overflow-hidden bg-[#0a0a0a]">
                    {!suiteImgError ? (
                      <img
                        src={GENERATED_ASSETS.consultationSuite}
                        alt="Ambiente institucional de atendimento jurídico com mármore escuro e detalhes em metal dourado"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => setSuiteImgError(true)}
                        className="h-full w-full object-cover object-center opacity-70"
                      />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-[#14120d] to-[#080808]" />
                    )}

                    {/* Architectural Grid & Stylized Location Pin Overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/55 to-[#080808]/40"
                    />
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 600 360"
                      className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
                      fill="none"
                    >
                      <path
                        d="M0 90h600M0 180h600M0 270h600M150 0v360M300 0v360M450 0v360"
                        stroke="#D6B45B"
                        strokeOpacity="0.35"
                        strokeWidth="0.75"
                      />
                      <circle
                        cx="300"
                        cy="165"
                        r="54"
                        stroke="#F2D98A"
                        strokeOpacity="0.45"
                        strokeDasharray="4 4"
                      />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F2D98A]/60 bg-[#080808]/90 shadow-[0_0_40px_rgba(214,180,91,0.35)]">
                        <MapPin className="h-7 w-7 text-[#F2D98A]" aria-hidden="true" />
                      </div>
                      <p className="mt-4 font-display text-2xl font-semibold text-[#F4F1E9] sm:text-3xl">
                        {OFFICE_INFO.addressLine1}
                      </p>
                      <p className="mt-1 text-sm text-[#AAA6A0] tabular-nums">
                        {OFFICE_INFO.addressLine2} · CEP {OFFICE_INFO.cep}
                      </p>
                      <p className="mt-4 max-w-md text-xs text-[#AAA6A0]/85">
                        Atendimento presencial mediante agendamento prévio pelo WhatsApp ou
                        formulário de contato.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="relative h-full min-h-[340px] w-full bg-[#0c0c0c]">
                    <iframe
                      title="Mapa de Buritis, Minas Gerais — Rua Ceará, 373"
                      src={OFFICE_INFO.osmEmbedUrl}
                      loading="lazy"
                      className="h-full min-h-[340px] w-full border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180 opacity-90"
                    />
                    <div className="pointer-events-none absolute bottom-3 left-3 rounded-lg border border-[#D6B45B]/30 bg-[#080808]/92 px-3 py-1.5 text-xs text-[#F4F1E9]">
                      {OFFICE_INFO.addressLine1} · {OFFICE_INFO.addressLine2}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
