import Link from 'next/link';
import { CourseCatalog } from '@/components/CourseCatalog';
import { HeroArt } from '@/components/Robot';
import { PointCards, Shot } from '@/components/BrickStudio';
import { getContacts, getCourses, getGallery } from '@/lib/data';
import { waLink } from '@/lib/format';
import { getDict, tr, type Locale } from '@/lib/i18n';
import { meta } from '@/lib/seo';

export function generateMetadata({ params }: { params: { locale: Locale } }) {
  const d = getDict(params.locale);
  return meta(params.locale, '', `TECHLAB — ${d.nav.courses.toLowerCase()} 5–17`, d.heroTitle + '. ' + d.heroText);
}

export default async function Home({ params: { locale: l } }: { params: { locale: Locale } }) {
  const d = getDict(l);
  const [courses, c, photos] = await Promise.all([getCourses(), getContacts(), getGallery()]);
  return (
    <>
      <section className="band bg-navy text-white">
        <div className="wrap grid items-center gap-8 md:grid-cols-[1.05fr_1fr]">
          <div>
            <h1>{d.heroTitle}</h1>
            <p className="max-w-[34em] text-lg text-slate-300">{d.heroText} {tr(c.address, l)}.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/${l}/courses`} className="btn">{d.ctaChoose}</Link>
              <Link href={`/${l}/contacts#apply`} className="btn-ghost">{d.ctaTrial}</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-7">
              {[['2019', d.factYears], ['4–5', d.factGroup], ['5–17', d.factAge]].map(([b, s]) => (
                <div key={b}><b className="block font-head text-3xl text-sun">{b}</b><span className="text-sm text-slate-300">{s}</span></div>
              ))}
            </div>
          </div>
          <div className="max-md:order-first max-md:max-h-[300px]"><HeroArt /></div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><h2 className="m-0">{d.nav.courses}</h2><Link href={`/${l}/courses`} className="btn-ghost">{d.allCourses}</Link></div>
          <CourseCatalog courses={courses} l={l} mode="chips" waHref={waLink(c.whatsapp)} />
        </div>
      </section>

      <section className="band pt-0">
        <div className="wrap">
          <h2>{d.advTitle}</h2>
          <div className="grid gap-0.5 overflow-hidden rounded-2xl bg-slate-200 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
            {d.adv.map(([b, s]) => <div key={b} className="bg-white p-5"><b className="mb-1.5 block font-head text-2xl text-brand">{b}</b>{s}</div>)}
          </div>
        </div>
      </section>

      <section className="band bg-[#eef2f6]">
        <div className="wrap grid items-center gap-8 md:grid-cols-2">
          <div>
            <h2>{d.bs.title}</h2>
            <p className="mt-0 text-[17px]">{d.bs.teaser}</p>
            <Link href={`/${l}/brickstudio`} className="btn">{d.details}</Link>
          </div>
          <Shot src="ide" alt={d.bs.shots.ide} />
          <div className="md:col-span-2"><PointCards d={d} /></div>
        </div>
      </section>

      {photos.length > 0 && (
        <section className="band pt-0">
          <div className="wrap">
            <h2>{d.gallery}</h2>
            <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2">
              {photos.map((p) => (
                <figure key={p.id} className="m-0 w-[280px] flex-none snap-start">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.url} alt={tr(p.caption, l)} loading="lazy" className="h-[200px] w-full rounded-xl object-cover" />
                  {tr(p.caption, l) && <figcaption className="note mt-1">{tr(p.caption, l)}</figcaption>}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="band bg-brand text-white">
        <div className="wrap grid items-center gap-8 md:grid-cols-2">
          <div><h2>{d.resTitle}</h2><p>{d.resText}</p><Link href={`/${l}/research`} className="btn">{d.details}</Link></div>
          <div><h2>{d.compTitle}</h2><p>{d.compText}</p><Link href={`/${l}/competitions`} className="btn-ghost">{d.details}</Link></div>
        </div>
      </section>
    </>
  );
}
