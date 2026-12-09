/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  captureUtmParams,
  initializeOptionalTrackers,
  trackConversionEvent,
} from './utils/analytics';
import { IntroCurtain } from './components/IntroCurtain';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndNeuralSections } from './components/AboutAndNeuralSections';
import { ClinicalAreasSection } from './components/ClinicalAreasSection';
import { JourneyAndFaqSections } from './components/JourneyAndFaqSections';
import { LocationAndFooter } from './components/LocationAndFooter';

export default function App() {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);

    captureUtmParams();
    initializeOptionalTrackers();

    const thresholds = [25, 50, 75, 90];
    const fired = new Set<number>();

    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = Math.round((window.scrollY / docHeight) * 100);
      thresholds.forEach((mark) => {
        if (pct >= mark && !fired.has(mark)) {
          fired.add(mark);
          trackConversionEvent('scroll_depth', `scroll_${mark}`, {
            depth_percent: mark,
          });
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      mq.removeEventListener('change', onChange);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0A1724] text-[#EAF3F8]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-[#347DA5] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Ir para o conteúdo principal
      </a>

      <IntroCurtain reducedMotion={reducedMotion} />
      <Navbar />

      <main id="conteudo-principal">
        <HeroSection reducedMotion={reducedMotion} />
        <AboutAndNeuralSections reducedMotion={reducedMotion} />
        <ClinicalAreasSection reducedMotion={reducedMotion} />
        <JourneyAndFaqSections reducedMotion={reducedMotion} />
      </main>

      <LocationAndFooter />
    </div>
  );
}
