export type ConversionChannel = 'whatsapp' | 'call' | 'lead_form' | 'booking_modal';

export interface LeadTrackingPayload {
  channel: ConversionChannel;
  location: string;
  carName?: string;
  zoneName?: string;
  phoneNumber?: string;
  value?: number;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[][];
      loaded?: boolean;
      version?: string;
      push?: (...args: unknown[]) => number;
    };
    _fbq?: unknown;
  }
}

const GOOGLE_ADS_ID = (import.meta.env.VITE_GOOGLE_ADS_ID ?? '').trim();
const GOOGLE_ADS_CONVERSION_LABEL = (
  import.meta.env.VITE_GOOGLE_ADS_CONVERSION_LABEL ?? ''
).trim();
const META_PIXEL_ID = (import.meta.env.VITE_META_PIXEL_ID ?? '').trim();

let trackingInitialized = false;

function isSafeAsciiId(value: string): boolean {
  return /^[A-Za-z0-9_-]{4,64}$/.test(value);
}

export function initAdTracking(): void {
  if (trackingInitialized || typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }
  trackingInitialized = true;

  if (isSafeAsciiId(GOOGLE_ADS_ID) && !document.querySelector('script[data-elite-gtag="true"]')) {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };
    }

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GOOGLE_ADS_ID)}`;
    script.dataset.eliteGtag = 'true';
    document.head.appendChild(script);

    window.gtag('js', new Date());
    window.gtag('config', GOOGLE_ADS_ID);
  }

  if (isSafeAsciiId(META_PIXEL_ID) && !document.querySelector('script[data-elite-fbq="true"]')) {
    if (typeof window.fbq !== 'function') {
      const fbqFn = function (...args: unknown[]) {
        if (fbqFn.callMethod) {
          fbqFn.callMethod(...args);
        } else {
          fbqFn.queue?.push(args);
        }
      } as NonNullable<Window['fbq']>;

      fbqFn.push = (...args: unknown[]) => {
        fbqFn(...args);
        return fbqFn.queue?.length ?? 0;
      };
      fbqFn.loaded = true;
      fbqFn.version = '2.0';
      fbqFn.queue = [];

      window.fbq = fbqFn;
      if (!window._fbq) {
        window._fbq = fbqFn;
      }
    }

    const pixelScript = document.createElement('script');
    pixelScript.async = true;
    pixelScript.src = 'https://connect.facebook.net/en_US/fbevents.js';
    pixelScript.dataset.eliteFbq = 'true';
    document.head.appendChild(pixelScript);

    window.fbq('init', META_PIXEL_ID);
    window.fbq('track', 'PageView');
  }
}

export function trackLeadConversion(payload: LeadTrackingPayload): void {
  if (typeof window === 'undefined') return;

  const estimatedValue = payload.value ?? 2000;
  const contentName = payload.carName ?? 'Elite Carz Inquiry';
  const area = payload.zoneName ?? 'Delhi NCR';

  // Push structured event for Google Tag Manager listeners
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'elite_carz_lead',
    lead_channel: payload.channel,
    lead_location: payload.location,
    car_name: contentName,
    service_area: area,
    phone_number: payload.phoneNumber,
    value: estimatedValue,
    currency: 'INR',
  });

  // Google Ads & GA4 gtag conversion tracking
  if (typeof window.gtag === 'function') {
    const channelEventName =
      payload.channel === 'whatsapp'
        ? 'whatsapp_click'
        : payload.channel === 'call'
          ? 'phone_call_click'
          : 'lead_form_submit';

    window.gtag('event', 'generate_lead', {
      event_category: payload.channel,
      event_label: payload.location,
      item_name: contentName,
      service_area: area,
      value: estimatedValue,
      currency: 'INR',
    });

    window.gtag('event', channelEventName, {
      event_category: 'engagement',
      event_label: payload.location,
      item_name: contentName,
      service_area: area,
      value: estimatedValue,
      currency: 'INR',
    });

    if (isSafeAsciiId(GOOGLE_ADS_ID) && isSafeAsciiId(GOOGLE_ADS_CONVERSION_LABEL)) {
      window.gtag('event', 'conversion', {
        send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_CONVERSION_LABEL}`,
        value: estimatedValue,
        currency: 'INR',
      });
    }
  }

  // Meta Pixel standard Lead + channel-specific custom event
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Lead', {
      content_name: contentName,
      content_category: payload.channel,
      placement: payload.location,
      city: area,
      value: estimatedValue,
      currency: 'INR',
    });

    const customMetaEvent =
      payload.channel === 'whatsapp'
        ? 'WhatsAppClick'
        : payload.channel === 'call'
          ? 'PhoneCallClick'
          : 'LeadFormSubmit';

    window.fbq('trackCustom', customMetaEvent, {
      placement: payload.location,
      car_name: contentName,
      city: area,
      phone_number: payload.phoneNumber,
    });
  }
}
