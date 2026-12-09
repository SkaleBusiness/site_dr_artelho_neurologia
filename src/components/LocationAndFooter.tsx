import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  MapPin,
  Instagram,
  Phone,
  X,
  MessageCircle,
} from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import {
  getConsentStatus,
  setConsentStatus,
  trackConversionEvent,
} from '../utils/analytics';
import { MagneticAction } from './MagneticAction';
import { SmartImage } from './SmartImage';

export const LocationAndFooter: React.FC = () => {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [consentChoice, setConsentChoice] = useState<
    'accepted' | 'rejected' | null
  >(() => getConsentStatus());
  const [showFloating, setShowFloating] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowFloating(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleConsent = (choice: 'accepted' | 'rejected') => {
    setConsentStatus(choice);
    setConsentChoice(choice);
  };

  const locationWhatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappMessages.location
  );
  const floatingWhatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappMessages.floating
  );

  return (
    <>
      {/* SEÇÃO 10 — Localização e conversão final */}
      <section
        id="localizacao"
        className="relative overflow-hidden bg-gradient-to-b from-[#0A1724] to-[#07111B] py-20 sm:py-28 text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-12 h-[480px] w-[480px] rounded-full bg-[#347DA5]/18 blur-[140px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-12">
            {/* Left: Conversion & Clinic Details */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#63B3DF]">
                Atendimento Particular · Rio Verde – GO
              </p>

              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.85rem] font-medium leading-[1.12] tracking-tight text-white">
                O próximo passo começa com uma{' '}
                <span className="font-editorial italic text-[#93D1F4]">
                  conversa.
                </span>
              </h2>

              <p className="mt-4 text-base sm:text-lg font-light leading-relaxed text-[#C5CFD8] max-w-xl">
                Atendimento neurológico individualizado em Rio Verde, Goiás,
                para pacientes de toda a região.
              </p>

              {/* Credentials & Clinic Block */}
              <div className="mt-8 glass-optical chromatic-edge rounded-3xl p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-white/10">
                  <div>
                    <p className="text-lg font-medium text-white">
                      {SITE_CONFIG.professional.displayName}
                    </p>
                    <p className="text-sm text-[#C5CFD8] tabular-nums">
                      {SITE_CONFIG.professional.specialty} ·{' '}
                      {SITE_CONFIG.professional.crm} |{' '}
                      {SITE_CONFIG.professional.rqe}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="h-5 w-5 text-[#63B3DF] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="text-sm font-light text-[#EAF3F8]">
                      <p className="font-medium text-white">
                        {SITE_CONFIG.clinic.name}
                      </p>
                      <p className="mt-1 text-[#C5CFD8]">
                        {SITE_CONFIG.clinic.addressLine1}
                      </p>
                      <p className="text-[#C5CFD8]">
                        {SITE_CONFIG.clinic.addressLine2}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="h-5 w-5 text-[#63B3DF] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="text-sm font-light text-[#EAF3F8]">
                      <p className="font-medium text-white">WhatsApp</p>
                      <p className="mt-1 text-[#C5CFD8] tabular-nums">
                        {SITE_CONFIG.contact.whatsappDisplay}
                      </p>
                      <p className="mt-1 text-xs text-[#C5CFD8]/75">
                        Atendimento regional para Jataí, Santa Helena de Goiás,
                        Montividiu, Quirinópolis e Acreúna.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                  <MagneticAction
                    href={locationWhatsappHref}
                    originSection="localizacao_final"
                    eventName="schedule_click"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#347DA5] hover:bg-[#3f91be] px-6 py-3.5 text-sm sm:text-base font-medium text-white shadow-[0_14px_34px_-10px_rgba(99,179,223,0.45)]"
                  >
                    <span>Agendar minha consulta</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticAction>

                  <a
                    href={SITE_CONFIG.clinic.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversionEvent('directions_click', 'localizacao_final')
                    }
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] hover:bg-white/[0.09] px-5 py-3.5 text-sm font-medium text-[#EAF3F8] transition-colors whitespace-nowrap"
                  >
                    <MapPin className="h-4 w-4 text-[#63B3DF]" aria-hidden="true" />
                    <span>Como chegar</span>
                  </a>

                  <a
                    href={SITE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversionEvent('instagram_click', 'localizacao_final')
                    }
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 hover:border-[#63B3DF]/50 px-5 py-3.5 text-sm font-normal text-[#C5CFD8] hover:text-white transition-colors whitespace-nowrap"
                  >
                    <Instagram className="h-4 w-4 text-[#63B3DF]" aria-hidden="true" />
                    <span>Acompanhe no Instagram</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Doctor Portrait + Architectural Location Preview (Zero invented coordinates) */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="relative flex-1 min-h-[280px] overflow-hidden rounded-3xl border border-white/12 bg-[#102231]">
                <SmartImage
                  src={SITE_CONFIG.assets.studioPortrait}
                  alt="Dr. Artelho Guimarães - Atendimento neurológico em Rio Verde"
                  className="h-full w-full object-cover object-[50%_15%]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07111B] via-[#07111B]/20 to-transparent" />
              </div>

              {/* Clean architectural map preview card linking to official Google Maps query */}
              <a
                href={SITE_CONFIG.clinic.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent('directions_click', 'mapa_previa')
                }
                aria-label="Abrir endereço da VIVSTAR – Centro Clínico no Google Maps"
                className="group relative overflow-hidden rounded-3xl border border-white/14 bg-[#0D1E2E] p-5 hover:border-[#63B3DF]/45 transition-colors block"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-25"
                >
                  <svg viewBox="0 0 400 140" className="h-full w-full">
                    <path
                      d="M0 32 H400 M0 88 H400 M80 0 V140 M220 0 V140 M330 0 V140"
                      stroke="#63B3DF"
                      strokeOpacity="0.35"
                      strokeWidth="1"
                    />
                    <path
                      d="M40 120 L220 68 L380 24"
                      stroke="#93D1F4"
                      strokeOpacity="0.65"
                      strokeWidth="2"
                      fill="none"
                    />
                  </svg>
                </div>

                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93D1F4]">
                      Localização do Consultório
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {SITE_CONFIG.clinic.name} · Parque dos Buritis
                    </p>
                    <p className="text-xs text-[#C5CFD8]">
                      Av. 1, 187 · Rio Verde – GO
                    </p>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#347DA5]/25 text-[#93D1F4] group-hover:bg-[#347DA5] group-hover:text-white transition-colors">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="bg-[#050C14] border-t border-white/10 pt-14 pb-24 md:pb-12 text-[#C5CFD8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-5">
              <img
                src={SITE_CONFIG.assets.logoLight}
                alt={SITE_CONFIG.professional.displayName}
                className="h-10 w-auto object-contain"
              />
              <p className="mt-4 text-sm text-[#EAF3F8] font-medium">
                {SITE_CONFIG.professional.displayName}
              </p>
              <p className="text-xs text-[#C5CFD8] tabular-nums">
                {SITE_CONFIG.professional.specialty} ·{' '}
                {SITE_CONFIG.professional.crm} | {SITE_CONFIG.professional.rqe}
              </p>
            </div>

            <div className="md:col-span-4 text-sm font-light">
              <p className="font-medium text-white">Local de atendimento</p>
              <p className="mt-2">{SITE_CONFIG.clinic.name}</p>
              <p>{SITE_CONFIG.clinic.addressLine1}</p>
              <p>{SITE_CONFIG.clinic.addressLine2}</p>
            </div>

            <div className="md:col-span-3 flex flex-col items-start gap-2.5 text-sm">
              <p className="font-medium text-white">Contato</p>
              <a
                href={buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.floating)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent('whatsapp_click', 'rodape')
                }
                className="hover:text-white transition-colors tabular-nums"
              >
                WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}
              </a>
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent('instagram_click', 'rodape')
                }
                className="hover:text-white transition-colors"
              >
                Instagram: {SITE_CONFIG.contact.instagramHandle}
              </a>
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="text-left text-[#93D1F4] hover:text-white underline underline-offset-4 transition-colors"
              >
                Política de privacidade
              </button>
            </div>
          </div>

          <div className="pt-8 space-y-4">
            <p className="text-xs font-light leading-relaxed text-[#C5CFD8]/75">
              As informações desta página possuem caráter informativo e não
              substituem uma avaliação médica individualizada.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#C5CFD8]/60">
              <p>
                © 2026 {SITE_CONFIG.professional.displayName}. Todos os direitos
                reservados.
              </p>
              <p>Estratégia, design e desenvolvimento por Skale Marketing.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Desktop Floating WhatsApp Button (Blue identity, hidden on mobile to avoid overlapping mobile bottom bar) */}
      {showFloating && (
        <div className="hidden md:block fixed bottom-6 right-6 z-40">
          <MagneticAction
            href={floatingWhatsappHref}
            originSection="floating_whatsapp"
            eventName="whatsapp_click"
            ariaLabel="Agendar consulta pelo WhatsApp"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#102231]/95 hover:bg-[#347DA5] border border-[#63B3DF]/45 px-5 py-3.5 text-sm font-medium text-white shadow-[0_18px_40px_-10px_rgba(5,13,21,0.75)] backdrop-blur-md"
          >
            <MessageCircle className="h-4 w-4 text-[#93D1F4]" aria-hidden="true" />
            <span>Agendar pelo WhatsApp</span>
          </MagneticAction>
        </div>
      )}

      {/* Mobile Bottom Conversion Bar (< md, compact <= 58px to respect 15% viewport sticky cap) */}
      {showFloating && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-white/15 bg-[#0A1724]/95 backdrop-blur-lg px-3 py-2">
          <div className="flex items-center gap-2">
            <a
              href={floatingWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent('whatsapp_click', 'mobile_sticky_bar')
              }
              className="flex-1 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#347DA5] px-4 py-2 text-sm font-medium text-white whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Agendar pelo WhatsApp</span>
            </a>

            <a
              href={SITE_CONFIG.clinic.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent('directions_click', 'mobile_sticky_bar')
              }
              aria-label="Como chegar no consultório"
              className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#EAF3F8]"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {/* Discreet LGPD Consent Banner */}
      {consentChoice === null && (
        <aside
          aria-label="Preferências de privacidade"
          className="fixed bottom-16 md:bottom-6 left-4 right-4 md:right-auto md:max-w-md z-40 rounded-2xl glass-optical p-4 sm:p-5 text-xs sm:text-sm text-[#EAF3F8]"
        >
          <p className="font-medium text-white">Privacidade e Cookies (LGPD)</p>
          <p className="mt-1.5 font-light leading-relaxed text-[#C5CFD8]">
            Utilizamos apenas recursos essenciais para o funcionamento desta
            página. Cookies de medição de audiência só são ativados mediante sua
            autorização, sem coleta de dados clínicos ou sensíveis.
          </p>
          <div className="mt-3.5 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleConsent('accepted')}
              className="min-h-[38px] rounded-lg bg-[#347DA5] hover:bg-[#3f91be] px-4 py-1.5 text-xs font-medium text-white transition-colors"
            >
              Aceitar medição
            </button>
            <button
              type="button"
              onClick={() => handleConsent('rejected')}
              className="min-h-[38px] rounded-lg border border-white/20 hover:bg-white/10 px-4 py-1.5 text-xs font-normal text-[#EAF3F8] transition-colors"
            >
              Apenas essenciais
            </button>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="ml-auto text-xs text-[#93D1F4] underline underline-offset-4"
            >
              Detalhes
            </button>
          </div>
        </aside>
      )}

      {/* Privacy Policy Modal */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
        >
          <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl bg-[#102231] border border-white/15 p-6 sm:p-8 text-[#EAF3F8]">
            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              aria-label="Fechar política de privacidade"
              className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <h2
              id="privacy-modal-title"
              className="text-2xl font-medium text-white pr-10"
            >
              Política de Privacidade e LGPD
            </h2>

            <div className="mt-5 space-y-4 text-sm font-light leading-relaxed text-[#C5CFD8]">
              <p>
                Esta página tem finalidade exclusivamente informativa sobre a
                atuação profissional do {SITE_CONFIG.professional.displayName} (
                {SITE_CONFIG.professional.crm} | {SITE_CONFIG.professional.rqe}
                ).
              </p>
              <p>
                <strong className="font-medium text-white">
                  1. Coleta de dados:
                </strong>{' '}
                Não solicitamos preenchimento de formulários médicos, sintomas
                ou informações sensíveis nesta página. Ao optar por entrar em
                contato via WhatsApp, a conversa ocorre diretamente na
                plataforma externa escolhida pelo visitante.
              </p>
              <p>
                <strong className="font-medium text-white">
                  2. Cookies e medição:
                </strong>{' '}
                Eventuais ferramentas de análise estatística (como Google
                Analytics ou pixels de campanha) somente são carregadas caso o
                visitante conceda consentimento expresso, e não recebem dados de
                saúde, sintomas ou diagnósticos.
              </p>
              <p>
                <strong className="font-medium text-white">
                  3. Direitos do titular:
                </strong>{' '}
                Em conformidade com a Lei Geral de Proteção de Dados (Lei nº
                13.709/2018), você pode solicitar esclarecimentos sobre
                privacidade diretamente pelos canais de contato oficiais
                informados nesta página.
              </p>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  handleConsent('rejected');
                  setPrivacyOpen(false);
                }}
                className="rounded-xl border border-white/20 px-4 py-2 text-xs text-[#C5CFD8] hover:text-white"
              >
                Usar apenas essenciais
              </button>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="rounded-xl bg-[#347DA5] px-5 py-2 text-xs font-medium text-white"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
