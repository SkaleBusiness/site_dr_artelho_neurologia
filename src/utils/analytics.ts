import { SITE_CONFIG } from '../config/siteConfig';

export type TrackingEventName =
  | 'whatsapp_click'
  | 'schedule_click'
  | 'instagram_click'
  | 'directions_click'
  | 'faq_expand'
  | 'scroll_depth';

const UTM_STORAGE_KEY = 'artelho_utm_params';
const CONSENT_STORAGE_KEY = 'artelho_lgpd_consent';

export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  fbclid?: string;
}

export function captureUtmParams(): UtmParams {
  if (typeof window === 'undefined') return {};
  try {
    const params = new URLSearchParams(window.location.search);
    const keys: (keyof UtmParams)[] = [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_term',
      'utm_content',
      'gclid',
      'fbclid',
    ];
    const captured: UtmParams = {};
    let hasNew = false;

    keys.forEach((key) => {
      const value = params.get(key);
      if (value) {
        captured[key] = value;
        hasNew = true;
      }
    });

    if (hasNew) {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(captured));
      return captured;
    }

    const existing = sessionStorage.getItem(UTM_STORAGE_KEY);
    return existing ? (JSON.parse(existing) as UtmParams) : {};
  } catch {
    return {};
  }
}

export function getConsentStatus(): 'accepted' | 'rejected' | null {
  if (typeof window === 'undefined') return null;
  try {
    const value = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === 'accepted' || value === 'rejected') return value;
    return null;
  } catch {
    return null;
  }
}

export function setConsentStatus(status: 'accepted' | 'rejected'): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, status);
    if (status === 'accepted') {
      initializeOptionalTrackers();
    }
  } catch {
    // Ignore storage quota / private browsing errors
  }
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

let trackersInitialized = false;

export function initializeOptionalTrackers(): void {
  if (typeof window === 'undefined' || trackersInitialized) return;
  if (getConsentStatus() !== 'accepted') return;

  const { ga4Id, gtmId, metaPixelId } = SITE_CONFIG.tracking;
  if (!ga4Id && !gtmId && !metaPixelId) return;

  trackersInitialized = true;
  window.dataLayer = window.dataLayer || [];

  if (ga4Id) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
    document.head.appendChild(script);
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args as unknown as Record<string, unknown>);
    };
    window.gtag('js', new Date());
    window.gtag('config', ga4Id, { anonymize_ip: true });
  }
}

/**
 * Emits non-sensitive navigation/conversion events only after user consent.
 * Never transmits symptoms, clinical diagnoses, or patient personal health data.
 */
export function trackConversionEvent(
  eventName: TrackingEventName,
  originSection: string,
  extraMeta?: Record<string, string | number>
): void {
  if (typeof window === 'undefined') return;
  if (getConsentStatus() !== 'accepted') return;

  const utms = captureUtmParams();
  const payload = {
    event: eventName,
    origin_section: originSection,
    ...utms,
    ...extraMeta,
  };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, {
      origin_section: originSection,
      ...extraMeta,
    });
  }
  if (typeof window.fbq === 'function') {
    window.fbq('trackCustom', eventName, {
      origin_section: originSection,
    });
  }
}
