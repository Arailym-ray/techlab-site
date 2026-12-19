import type { MetadataRoute } from 'next';
import { getCourses } from '@/lib/data';
import { locales } from '@/lib/i18n';
import { SITE } from '@/lib/seo';

export const revalidate = 3600;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ['', 'courses', 'schedule', 'competitions', 'research', 'brickstudio', 'about', 'contacts', 'privacy', ...(await getCourses()).map((c) => `courses/${c.slug}`)];
  return pages.flatMap((p) => locales.map((l) => ({
    url: `${SITE}/${l}${p ? '/' + p : ''}`, changeFrequency: 'weekly' as const, priority: p ? 0.7 : 1,
    alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${SITE}/${x}${p ? '/' + p : ''}`])) },
  })));
}
