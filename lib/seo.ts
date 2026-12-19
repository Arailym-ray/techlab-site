import type { Metadata } from 'next';
import { locales, type Locale } from './i18n';

export const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

/** Уникальные title/description, canonical, hreflang и Open Graph для каждой страницы. */
export function meta(l: Locale, path: string, title: string, description: string): Metadata {
  const p = path ? `/${path}` : '';
  return {
    title, description,
    alternates: { canonical: `${SITE}/${l}${p}`, languages: Object.fromEntries(locales.map((x) => [x === 'kk' ? 'kk-KZ' : x, `${SITE}/${x}${p}`])) },
    openGraph: { title, description, url: `${SITE}/${l}${p}`, siteName: 'TECHLAB', locale: l === 'kk' ? 'kk_KZ' : l === 'en' ? 'en_US' : 'ru_RU', type: 'website' },
    twitter: { card: 'summary', title, description },
  };
}
