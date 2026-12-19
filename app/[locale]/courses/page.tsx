import { CourseCatalog } from '@/components/CourseCatalog';
import { getContacts, getCourses } from '@/lib/data';
import { waLink } from '@/lib/format';
import { getDict, type Locale } from '@/lib/i18n';
import { meta } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export function generateMetadata({ params }: { params: { locale: Locale } }) {
  const d = getDict(params.locale);
  return meta(params.locale, 'courses', d.coursesTitle, d.coursesText);
}

export default async function Courses({ params: { locale: l }, searchParams }: { params: { locale: Locale }; searchParams: { age?: string } }) {
  const d = getDict(l), [courses, c] = await Promise.all([getCourses(), getContacts()]);
  const age = Math.min(17, Math.max(0, parseInt(searchParams.age || '0') || 0));
  return (
    <>
      <section className="pagehead band"><div className="wrap"><h1>{d.coursesTitle}</h1><p className="m-0 max-w-[44em] text-slate-300">{d.coursesText}</p></div></section>
      <section className="band"><div className="wrap"><CourseCatalog courses={courses} l={l} mode="filters" initialAge={age >= 5 ? age : 0} waHref={waLink(c.whatsapp)} /></div></section>
    </>
  );
}
