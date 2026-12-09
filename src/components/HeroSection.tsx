import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { HeroNeuralBackground } from './HeroNeuralBackground';
import { MagneticAction } from './MagneticAction';
import { SmartImage } from './SmartImage';

interface HeroSectionProps {
  reducedMotion: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ reducedMotion }) => {
  const heroWhatsappHref = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.hero);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-[#07111B] via-[#0A1724] to-[#102231] pt-28 sm:pt-32 lg:pt-28 pb-10 lg:pb-12"
    >
      {/* Ambient blue depth lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full bg-[#347DA5]/18 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-[-8%] h-[560px] w-[560px] rounded-full bg-[#63B3DF]/14 blur-[140px]"
      />

      {/* Subtle synaptic network background */}
      <HeroNeuralBackground reducedMotion={reducedMotion} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Hero Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10 min-h-[calc(100svh-12rem)] lg:min-h-[610px]">
          {/* Mobile-First Creative Portrait Entrance (top on mobile, right on desktop) */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 lg:order-2 lg:col-span-5 relative flex items-center justify-center"
          >
            {/* Subtle Hexagonal Optical Glass Architecture (echoing brand symbol) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <svg
                viewBox="0 0 420 460"
                className="w-[92%] max-w-[440px] h-auto opacity-35"
              >
                <defs>
                  <linearGradient id="heroHexGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#63B3DF" stopOpacity="0.55" />
                    <stop offset="50%" stopColor="#347DA5" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#EAF3F8" stopOpacity="0.35" />
                  </linearGradient>
                </defs>
                <polygon
                  points="210,18 388,120 388,340 210,442 32,340 32,120"
                  fill="none"
                  stroke="url(#heroHexGrad)"
                  strokeWidth="1.2"
                />
                <polygon
                  points="210,44 364,132 364,328 210,416 56,328 56,132"
                  fill="none"
                  stroke="#63B3DF"
                  strokeOpacity="0.18"
                  strokeWidth="0.8"
                  strokeDasharray="4 6"
                />
              </svg>
            </div>

            {/* Ambient Rim Light behind Doctor */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-radial from-[#347DA5]/35 via-[#102231]/20 to-transparent blur-2xl"
            />

            {/* Integrated Portrait (Last attached photo, organically masked into the deep blue space) */}
            <div className="relative w-full max-w-[330px] sm:max-w-[390px] lg:max-w-[470px]">
              <div className="relative aspect-[4/4.4] sm:aspect-[4/4.6] lg:aspect-[4/4.85] w-full overflow-hidden">
                <SmartImage
                  src={SITE_CONFIG.assets.heroPortrait}
                  alt="Dr. Artelho Guimarães, médico neurologista em Rio Verde"
                  loading="eager"
                  fetchPriority="high"
                  className="hero-portrait-mask h-full w-full object-cover object-[50%_14%] scale-[1.03] transition-transform duration-700"
                />
              </div>

              {/* Frosted optical identification card anchored gracefully at the base */}
              <div className="glass-optical chromatic-edge mx-auto -mt-10 sm:-mt-12 relative z-20 max-w-[92%] rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm sm:text-base font-medium text-white tracking-tight">
                      {SITE_CONFIG.professional.displayName}
                    </p>
                    <p className="text-xs text-[#C5CFD8] tabular-nums">
                      {SITE_CONFIG.professional.specialty} ·{' '}
                      {SITE_CONFIG.professional.crm} |{' '}
                      {SITE_CONFIG.professional.rqe}
                    </p>
                  </div>
                  <span className="hidden sm:inline-block text-[11px] font-medium text-[#93D1F4] tracking-wide whitespace-nowrap">
                    UniRV · UNICAMP
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Copy & Primary Conversion Composition (left on desktop, below portrait on mobile) */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-start text-left">
            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4 text-xs sm:text-[13px] font-medium tracking-[0.2em] text-[#93D1F4]"
            >
              NEUROLOGIA | RIO VERDE – GO
            </motion.p>

            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="text-[2.15rem] sm:text-5xl lg:text-[3.5rem] xl:text-[3.75rem] font-medium leading-[1.1] tracking-[-0.02em] text-white"
            >
              Precisão para compreender.
              <br />
              Cuidado para{' '}
              <span className="font-editorial italic text-[#93D1F4]">
                transformar.
              </span>
            </motion.h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl text-base sm:text-lg font-light leading-relaxed text-[#C5CFD8]"
            >
              Neurologia com atenção individualizada, graduação pela UniRV e
              residência médica e fellowship pela UNICAMP, com foco no
              diagnóstico e tratamento dos distúrbios do movimento.
            </motion.p>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#C5CFD8]/80 tabular-nums"
            >
              <span className="text-[#EAF3F8] font-medium">
                {SITE_CONFIG.professional.displayName}
              </span>
              <span aria-hidden="true">·</span>
              <span>{SITE_CONFIG.professional.specialty}</span>
              <span aria-hidden="true">·</span>
              <span>
                {SITE_CONFIG.professional.crm} | {SITE_CONFIG.professional.rqe}
              </span>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center gap-3.5"
            >
              <MagneticAction
                href={heroWhatsappHref}
                originSection="hero"
                eventName="schedule_click"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#347DA5] hover:bg-[#3f91be] px-7 py-3.5 text-sm sm:text-base font-medium text-white shadow-[0_14px_34px_-10px_rgba(99,179,223,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#63B3DF]"
              >
                <span>Agendar minha consulta</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticAction>

              <a
                href="#sobre"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#C5CFD8]/25 bg-white/[0.04] hover:bg-white/[0.09] hover:border-[#63B3DF]/50 px-7 py-3.5 text-sm sm:text-base font-normal text-[#EAF3F8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#63B3DF]"
              >
                <span>Conheça minha atuação</span>
              </a>
            </motion.div>
          </div>
        </div>

        {/* Section 02 — Autoridade Acadêmica (integrated credential strip) */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 lg:mt-8"
        >
          <div className="glass-optical chromatic-edge rounded-2xl px-6 py-5 sm:px-8 sm:py-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-white/12">
              {SITE_CONFIG.credentialsPillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className={`${
                    idx === 0
                      ? 'md:pr-8'
                      : idx === 1
                      ? 'md:px-8 pt-4 md:pt-0 border-t md:border-t-0 border-white/10'
                      : 'md:pl-8 pt-4 md:pt-0 border-t md:border-t-0 border-white/10'
                  }`}
                >
                  <p className="text-base sm:text-lg font-medium tracking-tight text-white">
                    {pillar.title}
                  </p>
                  <p className="mt-1 text-sm font-light text-[#C5CFD8]">
                    {pillar.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Subtle scroll indicator */}
          <div className="mt-7 flex justify-center">
            <a
              href="#sobre"
              aria-label="Rolar para apresentação do médico"
              className="group inline-flex flex-col items-center gap-1.5 text-xs text-[#C5CFD8]/65 hover:text-[#EAF3F8] transition-colors focus-visible:outline-2 focus-visible:outline-[#63B3DF] rounded p-1"
            >
              <span className="tracking-widest uppercase text-[10px]">
                Explorar
              </span>
              <ArrowDown
                className={`h-4 w-4 text-[#63B3DF] ${
                  reducedMotion ? '' : 'animate-bounce'
                }`}
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
