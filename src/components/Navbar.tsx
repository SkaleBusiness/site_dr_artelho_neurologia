import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { MagneticAction } from './MagneticAction';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappHref = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.header);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'px-3 sm:px-6 pt-2' : 'px-3 sm:px-6 pt-3'
      }`}
    >
      <div
        className={`mx-auto max-w-7xl rounded-2xl transition-all duration-300 glass-optical-nav ${
          scrolled ? 'px-4 sm:px-6 py-2' : 'px-4 sm:px-7 py-2.5'
        }`}
      >
        <div className="flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark / Logo */}
          <a
            href="#inicio"
            aria-label={`${SITE_CONFIG.professional.displayName} - Início`}
            className="shrink-0 py-0.5 focus-visible:outline-2 focus-visible:outline-[#63B3DF] rounded-lg"
          >
            <img
              src={SITE_CONFIG.assets.logoLight}
              alt={`${SITE_CONFIG.professional.displayName} – ${SITE_CONFIG.professional.specialty}`}
              className={`w-auto object-contain brightness-110 contrast-105 drop-shadow-[0_2px_12px_rgba(99,179,223,0.2)] transition-all duration-300 ${
                scrolled
                  ? 'h-11 sm:h-12 lg:h-[52px]'
                  : 'h-12 sm:h-14 lg:h-[60px]'
              }`}
            />
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-6 lg:gap-8"
          >
            {SITE_CONFIG.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 text-sm font-normal text-[#EAF3F8]/85 hover:text-white transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#63B3DF] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-[#63B3DF] rounded"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <MagneticAction
              href={whatsappHref}
              originSection="header"
              eventName="schedule_click"
              className="hidden sm:inline-flex items-center justify-center rounded-xl bg-[#347DA5] hover:bg-[#3e8fb9] px-5 py-2.5 text-xs sm:text-sm font-medium text-white shadow-[0_8px_24px_-6px_rgba(52,125,165,0.65)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#63B3DF]"
            >
              Agendar consulta
            </MagneticAction>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#EAF3F8] hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#63B3DF]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Compact Mobile Drawer */}
        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Menu mobile"
            className="md:hidden mt-3 pt-3 border-t border-white/10 flex flex-col gap-1 pb-1"
          >
            {SITE_CONFIG.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#EAF3F8]/90 hover:bg-white/5 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-xl bg-[#347DA5] px-4 py-2.5 text-sm font-medium text-white"
            >
              Agendar consulta
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};
