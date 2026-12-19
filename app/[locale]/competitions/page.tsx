import Link from 'next/link';
import { WaLink } from '@/components/WhatsApp';
import { getCompetitions, getContacts, getCourses } from '@/lib/data';
import { waLink } from '@/lib/format';
import { getDict, tr, type Locale } from '@/lib/i18n';
import { meta } from '@/lib/seo';

export function generateMetadata({ params }: { params: { locale: Locale } }) {
  const d = getDict(params.locale);
  return meta(params.locale, 'competitions', d.compTitle, d.compText);
}

export default async function Competitions({ params: { locale: l } }: { params: { locale: Locale } }) {
  const d = getDict(l), [list, c, courses] = await Promise.all([getCompetitions(), getContacts(), getCourses()]);
  const sport = courses.find((x) => x.is_sport);
  const fmt = (s: string) => new Date(s + 'T12:00:00').toLocaleDateString(l === 'en' ? 'en-GB' : l === 'kk' ? 'kk-KZ' : 'ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <>
      <section className="pagehead band"><div className="wrap"><h1>{d.compTitle}</h1><p className="m-0 max-w-[44em] text-slate-300">{d.compText}</p></div></section>
      <section className="band">
        <div className="wrap">
          <div className="grid gap-3.5 [grid-template-columns:repeat(auto-fill,minmax(270px,1fr))]">
            {list.map((x) => {
              const shown = x.confirmed && x.event_date; // даты — только после подтверждения организатором
              const title = tr(x.title, l) || x.category;
              return (
                <article key={x.id} className="card">
                  {x.photo_url && /* eslint-disable-next-line @next/next/no-img-element */ <img src={x.photo_url} alt={title} loading="lazy" className="h-40 w-full object-cover" />}
                  <div className="flex flex-1 flex-col gap-1.5 p-[18px]">
                    <span className="note">{x.category}</span>
                    <h3 className="m-0 text-lg">{title}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {x.age_min && <span className="tag">{x.age_min}–{x.age_max} {d.years}</span>}
                      <span className={x.registration === 'open' ? 'tag-sun' : 'tag'}>{d.reg[x.confirmed ? x.registration : 'tbc']}</span>
                    </div>
                    {shown ? <p className="m-0 font-bold">{fmt(x.event_date!)}{tr(x.place, l) && ` · ${tr(x.place, l)}`}</p> : <p className="muted m-0">{d.compTbc}</p>}
                    {tr(x.discipline, l) && <p className="m-0 text-sm">{tr(x.discipline, l)}</p>}
                    {tr(x.conditions, l) && <p className="muted m-0 whitespace-pre-line text-sm">{tr(x.conditions, l)}</p>}
                    {tr(x.results, l) && <p className="m-0 whitespace-pre-line text-sm"><b>{d.compResults}:</b> {tr(x.results, l)}</p>}
                    <div className="mt-auto pt-2">
                      {x.confirmed && x.registration === 'open' && sport
                        ? <Link className="btn min-h-[44px] w-full text-[15px]" href={`/${l}/contacts?course=${sport.slug}#apply`}>{d.compApply}</Link>
                        : <WaLink className="btn-ghost min-h-[44px] w-full text-[15px]" href={waLink(c.whatsapp, `${title} — ${d.compAsk}`)}>{d.compAsk}</WaLink>}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div><h2>{d.compHow}</h2><ol className="m-0 grid gap-2.5 pl-5 font-semibold">{d.compSteps.map((s) => <li key={s}>{s}</li>)}</ol></div>
            <div className="self-start rounded-2xl bg-navy p-6 text-white"><p className="mt-0">{d.compDiff}</p>{sport && <Link className="btn" href={`/${l}/courses/${sport.slug}`}>{tr(sport.name, l)}</Link>}</div>
          </div>
        </div>
      </section>
    </>
  );
}
