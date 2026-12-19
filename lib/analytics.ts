'use client';
type Ev = 'view_course' | 'select_pass' | 'submit_application' | 'whatsapp_click';
declare global { interface Window { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void } }
/** События аналитики (GA4 / Meta Pixel подключаются только при заданных ID). */
export function track(event: Ev, params: Record<string, string | number | undefined> = {}) {
  try {
    window.gtag?.('event', event, params);
    if (event === 'submit_application') window.fbq?.('track', 'Lead', params);
    else window.fbq?.('trackCustom', event, params);
  } catch { /* аналитика не должна ломать сайт */ }
}
