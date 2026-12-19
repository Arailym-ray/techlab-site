import Link from 'next/link';
import { getResearch } from '@/lib/data';
import { getDict, tr, type Locale } from '@/lib/i18n';
import { meta } from '@/lib/seo';

export function generateMetadata({ params }: { params: { locale: Locale } }) {
  const d = getDict(params.locale);
  return meta(params.locale, 'research', d.resTitle, d.resText);
}

export default async function Research({ params: { locale: l } }: { params: { locale: Locale } }) {
  const d = getDict(l), projects = await getResearch();
  return (
    <>
      <section className="band bg-[#3a1f7a] text-white"><div className="wrap"><h1>{d.resTitle}</h1><p className="max-w-[44em] text-white/85">{d.resText}</p><Link className="btn mt-3" href={`/${l}/contacts?course=research-junior#apply`}>{d.ctaTrial}</Link></div></section>
      <section className="band">
        <div className="wrap">
          <h2>{d.resDirs}</h2>
          <div className="flex flex-wrap gap-2.5">{d.resDirList.map((x) => <span key={x} className="tag px-4 py-2.5 text-base">{x}</span>)}</div>
          <h2 className="mt-10">{d.resStages}</h2>
          <ol className="m-0 grid list-none gap-2.5 p-0 [grid-template-columns:repeat(auto-fit,minmax(150px,1fr))]">
            {d.resStageList.map((s, i) => <li key={s} className="rounded-xl border border-slate-200 bg-white p-4 font-semibold"><span className="mb-2.5 grid h-[34px] w-[34px] place-items-center rounded-full bg-brand font-head text-white">{i + 1}</span>{s}</li>)}
          </ol>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div><h2>{d.resOut}</h2><ul className="m-0 grid gap-2 pl-5">{d.resOutList.map((s) => <li key={s}>{s}</li>)}</ul></div>
            <div className="self-start rounded-2xl bg-sun p-6">{d.resContest}</div>
          </div>
          {projects.length > 0 && (
            <>
              <h2 className="mt-10">{d.resProjects}</h2>
              <div className="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(270px,1fr))]">
                {projects.map((p) => (
                  <article key={p.id} className="card">
                    {p.photo_url && /* eslint-disable-next-line @next/next/no-img-element */ <img src={p.photo_url} alt={tr(p.title, l)} loading="lazy" className="h-44 w-full object-cover" />}
                    <div className="p-[18px]"><h3 className="text-lg">{tr(p.title, l)}{p.year ? ` · ${p.year}` : ''}</h3><p className="muted m-0">{tr(p.summary, l)}</p>
                      {p.github_url?.startsWith('https://') && <a className="mt-2 inline-block font-bold" href={p.github_url} target="_blank" rel="noopener">GitHub →</a>}</div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
