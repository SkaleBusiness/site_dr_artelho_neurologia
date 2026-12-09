import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, AlertCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { trackConversionEvent } from '../utils/analytics';
import { MagneticAction } from './MagneticAction';

interface JourneyAndFaqSectionsProps {
  reducedMotion: boolean;
}

export const JourneyAndFaqSections: React.FC<JourneyAndFaqSectionsProps> = ({
  reducedMotion,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    SITE_CONFIG.faqs[0].id
  );

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => {
      const next = prev === id ? null : id;
      if (next) {
        trackConversionEvent('faq_expand', 'faq', { faq_id: id });
      }
      return next;
    });
  };

  const differentialsWhatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappMessages.differentials
  );
  const whenToSeekWhatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappMessages.whenToSeek
  );

  return (
    <>
      {/* SEÇÃO 07 — Diferenciais da consulta */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F4F9FC] to-[#EAF3F8] py-20 sm:py-28 text-[#102231]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#347DA5]">
              A Experiência da Consulta
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.15] tracking-tight text-[#102231]">
              Sua história merece mais do que uma análise superficial.
            </h2>
            <p className="mt-4 text-base sm:text-lg font-light leading-relaxed text-[#35434F]">
              Uma consulta neurológica envolve compreender os sintomas,
              investigar o histórico clínico, realizar uma avaliação cuidadosa e
              discutir possibilidades diagnósticas e terapêuticas.
            </p>
          </div>

          {/* Four-step neural pathway timeline */}
          <div className="relative mt-14">
            {/* Animated neural connection line (desktop) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 40"
              preserveAspectRatio="none"
              className="hidden lg:block pointer-events-none absolute top-7 left-0 right-0 h-10 w-full"
            >
              <motion.path
                d="M 40 20 C 260 6, 360 34, 600 20 C 840 6, 940 34, 1160 20"
                fill="none"
                stroke="#347DA5"
                strokeOpacity="0.32"
                strokeWidth="1.5"
                initial={reducedMotion ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative z-10">
              {SITE_CONFIG.consultationSteps.map((step, idx) => (
                <motion.div
                  key={step.number}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="glass-optical-light rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#102231] text-sm font-medium text-[#93D1F4] tabular-nums">
                      {step.number}
                    </div>
                    <h3 className="mt-5 text-xl sm:text-2xl font-medium text-[#102231]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base font-light leading-relaxed text-[#35434F]">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-8 border-t border-[#102231]/10">
            <p className="font-editorial italic text-2xl sm:text-3xl text-[#102231]">
              Cuidar também é compreender.
            </p>

            <MagneticAction
              href={differentialsWhatsappHref}
              originSection="diferenciais_consulta"
              eventName="schedule_click"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#102231] hover:bg-[#19354d] px-7 py-3.5 text-sm sm:text-base font-medium text-white shadow-[0_14px_30px_-10px_rgba(16,34,49,0.35)]"
            >
              <span>Agendar minha avaliação neurológica</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticAction>
          </div>
        </div>
      </section>

      {/* SEÇÃO 08 — Quando procurar um neurologista? */}
      <section className="relative bg-[#102231] py-20 sm:py-28 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#63B3DF]">
                Sinais de Atenção
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.6rem] font-medium leading-[1.15] tracking-tight text-white">
                Seu corpo pode estar tentando dizer algo.
              </h2>
              <p className="mt-4 text-base sm:text-lg font-light leading-relaxed text-[#C5CFD8]">
                Esses sintomas podem ter diferentes causas. Uma avaliação
                neurológica permite investigar o quadro e orientar os próximos
                passos.
              </p>

              <div className="mt-8">
                <MagneticAction
                  href={whenToSeekWhatsappHref}
                  originSection="quando_procurar"
                  eventName="schedule_click"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#347DA5] hover:bg-[#3f91be] px-7 py-3.5 text-sm sm:text-base font-medium text-white shadow-[0_14px_34px_-10px_rgba(99,179,223,0.45)]"
                >
                  <span>Quero agendar uma consulta</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticAction>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-1 border-t border-white/12">
                {SITE_CONFIG.warningSymptoms.map((symptom, idx) => (
                  <div
                    key={symptom}
                    className="py-4 border-b border-white/12 flex items-baseline gap-3"
                  >
                    <span className="text-xs text-[#63B3DF] tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm sm:text-base font-light text-[#EAF3F8]">
                      {symptom}
                    </span>
                  </div>
                ))}
              </div>

              {/* Emergency clinical safety orientation */}
              <div className="mt-8 rounded-2xl border border-[#63B3DF]/25 bg-[#0A1724]/70 p-5 flex items-start gap-3.5">
                <AlertCircle
                  className="h-5 w-5 text-[#93D1F4] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-xs sm:text-sm font-light leading-relaxed text-[#C5CFD8]">
                  <strong className="font-medium text-white">
                    Orientação de segurança:
                  </strong>{' '}
                  Diante de sintomas neurológicos súbitos — como perda repentina
                  de força em um lado do corpo, dificuldade súbita para falar ou
                  assimetria facial — procure atendimento médico de emergência
                  imediatamente.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 09 — Perguntas frequentes */}
      <section className="bg-white py-20 sm:py-28 text-[#102231]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-left sm:text-center">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#347DA5]">
              Dúvidas Comuns
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-medium tracking-tight text-[#102231]">
              Perguntas frequentes
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#102231]/12 border-y border-[#102231]/12">
            {SITE_CONFIG.faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              const btnId = `faq-button-${faq.id}`;

              return (
                <div key={faq.id}>
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(faq.id)}
                      className="flex w-full min-h-[56px] items-center justify-between gap-4 py-5 text-left text-base sm:text-lg font-medium text-[#102231] hover:text-[#347DA5] transition-colors focus-visible:outline-2 focus-visible:outline-[#347DA5] rounded"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#347DA5] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="pb-5 pr-8 text-sm sm:text-base font-light leading-relaxed text-[#35434F]"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
