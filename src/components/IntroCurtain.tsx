import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SITE_CONFIG } from '../config/siteConfig';

interface IntroCurtainProps {
  reducedMotion: boolean;
}

export const IntroCurtain: React.FC<IntroCurtainProps> = ({ reducedMotion }) => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined' || reducedMotion) return false;
    try {
      if (sessionStorage.getItem('artelho_intro_seen') === '1') return false;
    } catch {
      // Ignore storage errors
    }
    return true;
  });

  useEffect(() => {
    if (!visible) return;
    try {
      sessionStorage.setItem('artelho_intro_seen', '1');
    } catch {
      // Ignore
    }
    const timer = window.setTimeout(() => setVisible(false), 780);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1724] pointer-events-none"
        >
          <div className="relative flex flex-col items-center">
            <svg
              viewBox="0 0 240 120"
              className="pointer-events-none absolute -inset-12 h-[calc(100%+6rem)] w-[calc(100%+6rem)] opacity-35"
            >
              <motion.path
                d="M12,60 C64,20 176,100 228,60"
                fill="none"
                stroke="#63B3DF"
                strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
              />
              <motion.path
                d="M28,96 C88,42 152,78 212,24"
                fill="none"
                stroke="#347DA5"
                strokeWidth="0.9"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.08, ease: 'easeOut' }}
              />
            </svg>
            <motion.img
              src={SITE_CONFIG.assets.logoLight}
              alt=""
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-14 sm:h-16 w-auto object-contain"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
