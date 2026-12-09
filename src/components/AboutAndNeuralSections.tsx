import React, { Suspense, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { MagneticAction } from './MagneticAction';
import { SmartImage } from './SmartImage';

const NeuralBrainCanvas = React.lazy(() =>
  import('./NeuralBrainCanvas').then((m) => ({ default: m.NeuralBrainCanvas }))
);

interface AboutAndNeuralSectionsProps {
  reducedMotion: boolean;
}

export const AboutAndNeuralSections: React.FC<AboutAndNeuralSectionsProps> = ({
  reducedMotion,
}) => {
  const neuralSectionRef = useRef<HTMLElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const el = neuralSectionRef.current;
    if (!el || reducedMotion) return;

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const total = viewportH + rect.height;
      const current = viewportH - rect.top;
      const clamped = Math.max(0, Math.min(1, current / Math.max(total, 1)));
      setScrollProgress(clamped);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const aboutWhatsappHref = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.about);

  return (
    <>
      {/* SEÇÃO 03 — Apresentação do médico */}
      <section
        id="sobre"
        className="relative overflow-hidden bg-gradient-to-b from-[#EAF3F8] via-[#F4F9FC] to-[#FFFFFF] py-20 sm:py-28 text-[#102231]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-14">
            {/* Editorial portrait column */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col"
            >
              <div className="relative flex-1 min-h-[380px] sm:min-h-[460px] overflow-hidden rounded-3xl bg-[#102231] shadow-[0_24px_60px_-20px_rgba(16,34,49,0.28)]">
                <SmartImage
                  src={SITE_CONFIG.assets.studioPortrait}
                  alt="Dr. Artelho Guimarães, médico neurologista com residência e fellowship pela UNICAMP"
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1724]/85 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 glass-optical rounded-2xl px-4 py-3 text-white">
                  <p className="text-sm font-medium">
                    {SITE_CONFIG.professional.fullName}
                  </p>
                  <p className="mt-0.5 text-xs text-[#C5CFD8] tabular-nums">
                    {SITE_CONFIG.professional.specialty} ·{' '}
                    {SITE_CONFIG.professional.crm} |{' '}
                    {SITE_CONFIG.professional.rqe}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* First-person editorial biography */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-center"
            >
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#347DA5]">
                Apresentação
              </p>

              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.65rem] font-medium leading-[1.15] tracking-tight text-[#102231]">
                Por trás de cada diagnóstico, existe uma{' '}
                <span className="font-editorial italic text-[#347DA5]">
                  história
                </span>{' '}
                que merece ser ouvida.
              </h2>

              <div className="mt-6 space-y-4 text-base sm:text-[1.0625rem] font-light leading-[1.7] text-[#35434F]">
                <p>
                  Sou o Dr. Artelho Guimarães, médico graduado pela Universidade
                  de Rio Verde (UniRV), com residência médica em Neurologia e
                  fellowship pela UNICAMP em distúrbios do movimento, toxina
                  botulínica em Neurologia e reabilitação.
                </p>
                <p>
                  Acredito que um atendimento neurológico de qualidade começa
                  pela escuta. Cada paciente apresenta uma história,
                  necessidades e desafios que precisam ser compreendidos de
                  maneira individualizada.
                </p>
                <p>
                  Meu trabalho é unir conhecimento científico, investigação
                  diagnóstica cuidadosa e atenção humana para construir
                  estratégias terapêuticas adequadas a cada realidade.
                </p>
              </div>

              {/* Three-pillar visual highlight */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-[#102231]/12 py-5">
                <div>
                  <p className="text-sm font-medium text-[#102231]">
                    Conhecimento científico.
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-[#102231]">
                    Precisão diagnóstica.
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-[#102231]">
                    Cuidado individualizado.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticAction
                  href={aboutWhatsappHref}
                  originSection="apresentacao"
                  eventName="schedule_click"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#102231] hover:bg-[#19354d] px-7 py-3.5 text-sm sm:text-base font-medium text-white shadow-[0_14px_30px_-10px_rgba(16,34,49,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347DA5]"
                >
                  <span>Agende uma avaliação comigo</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticAction>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 04 — Experiência neural imersiva */}
      <section
        ref={neuralSectionRef}
        className="relative overflow-hidden bg-[#0A1724] py-20 sm:py-28 text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_65%_50%,rgba(52,125,165,0.22),transparent_65%)]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#63B3DF]">
                Sistema Nervoso e Movimento
              </p>

              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.14] tracking-tight text-white">
                O{' '}
                <span className="font-editorial italic text-[#93D1F4]">
                  movimento
                </span>{' '}
                começa muito antes de você perceber.
              </h2>

              <div className="mt-6 space-y-4 text-base sm:text-[1.0625rem] font-light leading-relaxed text-[#C5CFD8]">
                <p>
                  O cérebro e o sistema nervoso coordenam movimentos,
                  equilíbrio, postura e diversas funções essenciais à nossa
                  autonomia. Quando essas conexões sofrem alterações,
                  atividades simples podem se tornar verdadeiros desafios.
                </p>
                <p>
                  A neurologia investiga essas alterações para compreender suas
                  causas e orientar o tratamento adequado.
                </p>
              </div>
            </motion.div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="relative h-full w-full min-h-[380px] lg:min-h-[540px] flex items-center justify-center">
                    <div className="relative w-full max-w-[540px] aspect-[5/4] overflow-hidden rounded-3xl border border-white/10 bg-[#0A1724] flex items-center justify-center p-6">
                      <svg
                        viewBox="0 0 480 390"
                        aria-label="Representação conceitual do cérebro humano"
                        className="h-full w-full opacity-80"
                      >
                        <g stroke="#63B3DF" strokeWidth="1" fill="none" strokeOpacity="0.45">
                          <polygon points="78,175 112,115 162,138 182,78 262,64 342,84 398,136 406,198 372,248 318,225 246,246 178,256 148,205 92,226" />
                        </g>
                      </svg>
                    </div>
                  </div>
                }
              >
                <NeuralBrainCanvas
                  scrollProgress={scrollProgress}
                  reducedMotion={reducedMotion}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
