import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, Plus, Minus } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { MagneticAction } from './MagneticAction';
import { SmartImage } from './SmartImage';

interface ClinicalAreasSectionProps {
  reducedMotion: boolean;
}

export const ClinicalAreasSection: React.FC<ClinicalAreasSectionProps> = ({
  reducedMotion,
}) => {
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [selectedCompactId, setSelectedCompactId] = useState<string>(
    SITE_CONFIG.compactConditions[0].id
  );

  const toggleCard = (id: string) => {
    setExpandedCardId((prev) => (prev === id ? null : id));
  };

  const selectedCompact =
    SITE_CONFIG.compactConditions.find((c) => c.id === selectedCompactId) ||
    SITE_CONFIG.compactConditions[0];

  const areasWhatsappHref = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.areas);
  const botulinumWhatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappMessages.botulinum
  );

  const [parkinson, tremores, distonias, espasticidade, toxina] =
    SITE_CONFIG.priorityConditions;

  return (
    <>
      {/* SEÇÃO 05 — Principais áreas de atuação (Bento Grid assimétrico) */}
      <section
        id="atuacao"
        className="relative bg-[#EAF3F8] py-20 sm:py-28 text-[#102231]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#347DA5]">
              Áreas de Atuação
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.15] tracking-tight text-[#102231]">
              Entender os sintomas é o primeiro passo.
            </h2>
            <p className="mt-3 text-base sm:text-lg font-light text-[#35434F]">
              Conheça algumas das condições neurológicas que fazem parte da
              minha atuação.
            </p>
          </div>

          {/* Asymmetric Bento Grid */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* 1. Doença de Parkinson (Featured hero Bento block - 7 cols) */}
            <motion.article
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 group relative overflow-hidden rounded-3xl bg-[#102231] text-white border border-white/10 shadow-[0_24px_50px_-20px_rgba(16,34,49,0.35)] flex flex-col justify-between"
            >
              <div className="relative h-56 sm:h-64 w-full overflow-hidden">
                <SmartImage
                  src={parkinson.image!}
                  alt={parkinson.imageAlt!}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102231] via-[#102231]/35 to-transparent" />
              </div>

              <div className="relative p-6 sm:p-8 -mt-12">
                <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#93D1F4]">
                  Atuação Prioritária
                </span>
                <h3 className="mt-2 text-2xl sm:text-3xl font-medium tracking-tight text-white">
                  {parkinson.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base font-light leading-relaxed text-[#C5CFD8]">
                  {parkinson.shortDescription}
                </p>

                {expandedCardId === parkinson.id && (
                  <p className="mt-4 pt-4 border-t border-white/12 text-sm font-light leading-relaxed text-[#EAF3F8]">
                    {parkinson.expandedDetails}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    aria-expanded={expandedCardId === parkinson.id}
                    onClick={() => toggleCard(parkinson.id)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#93D1F4] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#63B3DF] rounded px-1"
                  >
                    <span>
                      {expandedCardId === parkinson.id
                        ? 'Recolher detalhes'
                        : 'Saiba mais sobre a avaliação'}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        expandedCardId === parkinson.id ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <a
                    href={buildWhatsAppUrl(parkinson.whatsappContext)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-white hover:text-[#93D1F4] transition-colors whitespace-nowrap"
                  >
                    <span>Agendar avaliação</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>

            {/* 2. Tremores (5 cols) */}
            <motion.article
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.06 }}
              className="lg:col-span-5 group overflow-hidden rounded-3xl glass-optical-light flex flex-col justify-between"
            >
              <div className="relative h-56 sm:h-64 w-full overflow-hidden">
                <SmartImage
                  src={tremores.image!}
                  alt={tremores.imageAlt!}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#EAF3F8] via-transparent to-transparent" />
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-medium tracking-tight text-[#102231]">
                    {tremores.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base font-light leading-relaxed text-[#35434F]">
                    {tremores.shortDescription}
                  </p>
                  {expandedCardId === tremores.id && (
                    <p className="mt-4 pt-4 border-t border-[#102231]/10 text-sm font-light leading-relaxed text-[#102231]">
                      {tremores.expandedDetails}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    aria-expanded={expandedCardId === tremores.id}
                    onClick={() => toggleCard(tremores.id)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#347DA5] hover:text-[#102231] transition-colors focus-visible:outline-2 focus-visible:outline-[#347DA5] rounded px-1"
                  >
                    <span>
                      {expandedCardId === tremores.id
                        ? 'Recolher detalhes'
                        : 'Compreender mais'}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        expandedCardId === tremores.id ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>
            </motion.article>

            {/* 3. Distonias (4 cols) */}
            <motion.article
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-4 rounded-3xl bg-white border border-[#102231]/10 p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#347DA5]">
                  Distúrbio do Movimento
                </span>
                <h3 className="mt-2 text-2xl font-medium tracking-tight text-[#102231]">
                  {distonias.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base font-light leading-relaxed text-[#35434F]">
                  {distonias.shortDescription}
                </p>
                {expandedCardId === distonias.id && (
                  <p className="mt-4 pt-4 border-t border-[#102231]/10 text-sm font-light leading-relaxed text-[#102231]">
                    {distonias.expandedDetails}
                  </p>
                )}
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  aria-expanded={expandedCardId === distonias.id}
                  onClick={() => toggleCard(distonias.id)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#347DA5] hover:text-[#102231] transition-colors focus-visible:outline-2 focus-visible:outline-[#347DA5] rounded px-1"
                >
                  <span>
                    {expandedCardId === distonias.id
                      ? 'Recolher detalhes'
                      : 'Saiba mais'}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      expandedCardId === distonias.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
            </motion.article>

            {/* 4. Espasticidade (4 cols with human autonomy photo) */}
            <motion.article
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="lg:col-span-4 group overflow-hidden rounded-3xl bg-white border border-[#102231]/10 flex flex-col justify-between"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <SmartImage
                  src={espasticidade.image!}
                  alt={espasticidade.imageAlt!}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-medium tracking-tight text-[#102231]">
                    {espasticidade.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base font-light leading-relaxed text-[#35434F]">
                    {espasticidade.shortDescription}
                  </p>
                  {expandedCardId === espasticidade.id && (
                    <p className="mt-4 pt-4 border-t border-[#102231]/10 text-sm font-light leading-relaxed text-[#102231]">
                      {espasticidade.expandedDetails}
                    </p>
                  )}
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    aria-expanded={expandedCardId === espasticidade.id}
                    onClick={() => toggleCard(espasticidade.id)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#347DA5] hover:text-[#102231] transition-colors focus-visible:outline-2 focus-visible:outline-[#347DA5] rounded px-1"
                  >
                    <span>
                      {expandedCardId === espasticidade.id
                        ? 'Recolher detalhes'
                        : 'Saiba mais'}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        expandedCardId === espasticidade.id ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>
            </motion.article>

            {/* 5. Toxina botulínica terapêutica (4 cols) */}
            <motion.article
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="lg:col-span-4 rounded-3xl bg-gradient-to-br from-[#102231] to-[#17364F] text-white border border-white/10 p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#93D1F4]">
                  Recurso Terapêutico
                </span>
                <h3 className="mt-2 text-2xl font-medium tracking-tight text-white">
                  {toxina.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base font-light leading-relaxed text-[#C5CFD8]">
                  {toxina.shortDescription}
                </p>
                {expandedCardId === toxina.id && (
                  <p className="mt-4 pt-4 border-t border-white/15 text-sm font-light leading-relaxed text-[#EAF3F8]">
                    {toxina.expandedDetails}
                  </p>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                <button
                  type="button"
                  aria-expanded={expandedCardId === toxina.id}
                  onClick={() => toggleCard(toxina.id)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#93D1F4] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#63B3DF] rounded px-1"
                >
                  <span>
                    {expandedCardId === toxina.id
                      ? 'Recolher detalhes'
                      : 'Saiba mais'}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      expandedCardId === toxina.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <a
                  href="#tratamentos"
                  className="text-sm font-normal text-white/80 hover:text-white underline decoration-[#63B3DF]/50 underline-offset-4 transition-colors whitespace-nowrap"
                >
                  Ver seção
                </a>
              </div>
            </motion.article>
          </div>

          {/* Compact interactive composition for the remaining 9 conditions */}
          <div className="mt-12 rounded-3xl bg-white/80 border border-[#102231]/10 p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <h3 className="text-lg sm:text-xl font-medium text-[#102231]">
                  Outras condições avaliadas em consultório
                </h3>
                <p className="mt-1 text-sm font-light text-[#35434F]">
                  Selecione uma condição para consultar uma breve descrição
                  informativa.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {SITE_CONFIG.compactConditions.map((item) => {
                    const active = item.id === selectedCompact.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedCompactId(item.id)}
                        className={`min-h-[40px] rounded-xl px-4 py-2 text-sm transition-colors text-left focus-visible:outline-2 focus-visible:outline-[#347DA5] ${
                          active
                            ? 'bg-[#102231] text-white font-medium'
                            : 'bg-[#EAF3F8] text-[#102231] hover:bg-[#dceaf2] font-normal'
                        }`}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#EAF3F8] p-6 border border-[#347DA5]/15">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-base sm:text-lg font-medium text-[#102231]">
                    {selectedCompact.name}
                  </p>
                  <span className="text-xs text-[#347DA5] font-medium whitespace-nowrap">
                    Nota informativa
                  </span>
                </div>
                <p className="mt-2.5 text-sm sm:text-base font-light leading-relaxed text-[#35434F]">
                  {selectedCompact.summary}
                </p>
                <p className="mt-4 text-xs text-[#35434F]/80">
                  A definição diagnóstica e a conduta dependem sempre de
                  avaliação médica presencial individualizada.
                </p>
              </div>
            </div>

            {/* Section 05 closing CTA */}
            <div className="mt-8 pt-7 border-t border-[#102231]/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
              <p className="text-base sm:text-lg font-medium text-[#102231] max-w-2xl">
                Você apresenta algum desses sintomas ou está buscando atendimento
                para um familiar?
              </p>

              <MagneticAction
                href={areasWhatsappHref}
                originSection="areas_de_atuacao"
                eventName="whatsapp_click"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#347DA5] hover:bg-[#2a6b8f] px-6 py-3.5 text-sm sm:text-base font-medium text-white shadow-[0_12px_28px_-10px_rgba(52,125,165,0.55)]"
              >
                <span>Conversar com a equipe de atendimento</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticAction>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 06 — Toxina botulínica na Neurologia */}
      <section
        id="tratamentos"
        className="relative overflow-hidden bg-[#0A1724] py-20 sm:py-28 text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-[460px] w-[460px] rounded-full bg-[#347DA5]/16 blur-[130px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-12">
            {/* Editorial medical visual */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6 flex"
            >
              <div className="relative w-full min-h-[300px] sm:min-h-[380px] overflow-hidden rounded-3xl border border-white/12 bg-[#102231]">
                <SmartImage
                  src={SITE_CONFIG.assets.botulinumMedical}
                  alt="Frasco estéril e seringa de precisão sobre vidro óptico em ambiente clínico"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0A1724]/70 via-transparent to-transparent" />
              </div>
            </motion.div>

            {/* Editorial copy & indications */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="lg:col-span-6 flex flex-col justify-center"
            >
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#63B3DF]">
                Terapêutica Neurológica
              </p>

              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.6rem] font-medium leading-[1.15] tracking-tight text-white">
                Muito além da estética.
                <br />A toxina botulínica na{' '}
                <span className="font-editorial italic text-[#93D1F4]">
                  Neurologia.
                </span>
              </h2>

              <div className="mt-5 space-y-4 text-base font-light leading-relaxed text-[#C5CFD8]">
                <p>
                  A toxina botulínica é um recurso terapêutico utilizado na
                  neurologia para o manejo de determinadas condições que
                  envolvem contrações musculares involuntárias, espasticidade e
                  outros sintomas neurológicos.
                </p>
                <p>
                  Quando corretamente indicada, pode contribuir para a redução
                  de dores, controle de contrações musculares, conforto e
                  funcionalidade.
                </p>
              </div>

              <div className="mt-7">
                <p className="text-xs font-medium tracking-[0.15em] uppercase text-[#93D1F4]">
                  Possíveis indicações
                </p>
                <ul className="mt-3 divide-y divide-white/10 border-y border-white/10">
                  {SITE_CONFIG.botulinumIndications.map((indication) => (
                    <li
                      key={indication}
                      className="flex items-center justify-between py-3 text-sm sm:text-base text-[#EAF3F8]"
                    >
                      <span>{indication}</span>
                      <Plus
                        className="h-3.5 w-3.5 text-[#63B3DF]/70 shrink-0"
                        aria-hidden="true"
                      />
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-5 text-sm font-light italic text-[#C5CFD8]/90">
                Cada indicação exige avaliação médica, planejamento
                individualizado e acompanhamento dos resultados.
              </p>

              <div className="mt-7">
                <MagneticAction
                  href={botulinumWhatsappHref}
                  originSection="toxina_botulinica"
                  eventName="whatsapp_click"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#347DA5] hover:bg-[#3f91be] px-7 py-3.5 text-sm sm:text-base font-medium text-white shadow-[0_14px_34px_-10px_rgba(99,179,223,0.45)]"
                >
                  <span>Saiba se o tratamento é indicado para você</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticAction>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};
