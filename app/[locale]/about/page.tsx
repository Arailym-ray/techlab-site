import { getCoaches, getGallery } from '@/lib/data';
import { getDict, tr, type Locale } from '@/lib/i18n';
import { meta } from '@/lib/seo';

export function generateMetadata({ params }: { params: { locale: Locale } }) {
  const d = getDict(params.locale);
  return meta(params.locale, 'about', d.aboutTitle, d.aboutText);
}

export default async function About({ params: { locale: l } }: { params: { locale: Locale } }) {
  const d = getDict(l), [coaches, photos] = await Promise.all([getCoaches(), getGallery()]);
  return (
    <>
      <section className="pagehead band"><div className="wrap"><h1>{d.aboutTitle}</h1><p className="m-0 max-w-[44em] text-slate-300">{d.aboutText}</p></div></section>
      <section className="band">
        <div className="wrap">
          <div className="grid gap-0.5 overflow-hidden rounded-2xl bg-slate-200 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
            {d.adv.map(([b, s]) => <div key={b} className="bg-white p-5"><b className="mb-1.5 block font-head text-2xl text-brand">{b}</b>{s}</div>)}
          </div>
          {coaches.length > 0 && (
            <>
              <h2 className="mt-12">{d.coaches}</h2>
              <div className="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(230px,1fr))]">
                {coaches.map((c) => (
                  <article key={c.id} className="card">
                    {c.photo_url && /* eslint-disable-next-line @next/next/no-img-element */ <img src={c.photo_url} alt={tr(c.name, l)} loading="lazy" className="aspect-square w-full object-cover" />}
                    <div className="p-[18px]"><h3 className="text-lg">{tr(c.name, l)}</h3><p className="muted m-0 whitespace-pre-line">{tr(c.bio, l)}</p></div>
                  </article>
                ))}
              </div>
            </>
          )}
          <div className="mt-12"><h2>{d.equipment}</h2><ul className="m-0 grid gap-2 pl-5 sm:grid-cols-2">{d.equipmentList.map((s) => <li key={s}>{s}</li>)}</ul></div>
          {photos.length > 0 && (
            <>
              <h2 className="mt-12">{d.gallery}</h2>
              <div className="grid gap-3 [grid-template-columns:repeat(auto-fill,minmax(220px,1fr))]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {photos.map((p) => <img key={p.id} src={p.url} alt={tr(p.caption, l)} loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" />)}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
