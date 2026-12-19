import Link from 'next/link';
import { ScheduleBoard } from '@/components/ScheduleBoard';
import { WaLink } from '@/components/WhatsApp';
import { getContacts, getCourses, getPromotions, getSlots, getTariffs } from '@/lib/data';
import { money, waLink } from '@/lib/format';
import { getDict, tr, type Locale } from '@/lib/i18n';
import { meta } from '@/lib/seo';
import type { Course, Tariff } from '@/lib/types';

export function generateMetadata({ params }: { params: { locale: Locale } }) {
  const d = getDict(params.locale);
  return meta(params.locale, 'schedule', d.schedTitle, `${d.schedText} ${d.trialText}`);
}

function PriceTable({ rows, cols, l }: { rows: [Course, Tariff[]][]; cols: number[]; l: Locale }) {
  const d = getDict(l);
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="w-full min-w-[560px] border-collapse text-left">
        <thead className="bg-navy text-sm text-white"><tr><th className="p-3.5">{d.course}</th>{cols.map((n) => <th key={n} className="p-3.5">{d.lessons(n)}</th>)}</tr></thead>
        <tbody>
          {rows.map(([c, ts]) => (
            <tr key={c.id} className="border-t border-slate-200">
              <td className="p-3.5 font-bold"><Link href={`/${l}/courses/${c.slug}`}>{tr(c.name, l)}</Link></td>
              {cols.map((n) => <td key={n} className="whitespace-nowrap p-3.5 font-bold tabular-nums">{money(ts.find((t) => t.lessons === n)?.price)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function Schedule({ params: { locale: l } }: { params: { locale: Locale } }) {
  const d = getDict(l);
  const [courses, tariffs, slots, promos, c] = await Promise.all([getCourses(), getTariffs(), getSlots(), getPromotions(), getContacts()]);
  const withT = courses.filter((x) => !x.price_on_request).map((x) => [x, tariffs.filter((t) => t.course_id === x.id)] as [Course, Tariff[]]).filter(([, t]) => t.length);
  // Курсы с одинаковой сеткой абонементов идут в одну таблицу (Python — отдельной)
  const groups = new Map<string, [Course, Tariff[]][]>();
  withT.forEach((r) => { const k = r[1].map((t) => t.lessons).sort((a, b) => a - b).join(','); groups.set(k, [...(groups.get(k) || []), r]); });
  const merged = new Map<string, [Course, Tariff[]][]>();
  groups.forEach((rows, k) => { const key = k.split(',').every((n) => ['1', '4', '8', '12'].includes(n)) ? '1,4,8,12' : k; merged.set(key, [...(merged.get(key) || []), ...rows]); });
  const onRequest = courses.filter((x) => x.price_on_request);
  return (
    <>
      <section className="pagehead band"><div className="wrap"><h1>{d.schedTitle}</h1><p className="m-0 max-w-[44em] text-slate-300">{d.schedText}</p></div></section>
      <section className="band">
        <div className="wrap grid gap-6">
          <h2 className="m-0">{d.passes}</h2>
          {[...merged.entries()].map(([k, rows]) => <PriceTable key={k} rows={rows} cols={k.split(',').map(Number)} l={l} />)}
          {onRequest.map((x) => <p key={x.id} className="m-0"><b>{tr(x.name, l)}:</b> {d.askPrice} · <WaLink href={waLink(c.whatsapp, d.waMsg(tr(x.name, l)))}>WhatsApp</WaLink></p>)}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl bg-sun p-6"><h3>{d.trialTitle}</h3><p className="m-0 mb-1.5 font-head text-4xl font-bold">2 500 ₸</p><p className="m-0">{d.trialText}</p></div>
            <div><h3>{d.rulesTitle}</h3><ul className="m-0 grid gap-2 pl-5">{d.rules.map((r) => <li key={r}>{r}</li>)}</ul></div>
          </div>
          {promos.length > 0 && (
            <div><h2>{d.promos}</h2>
              <div className="grid gap-3 [grid-template-columns:repeat(auto-fill,minmax(260px,1fr))]">
                {promos.map((p) => (
                  <div key={p.id} className="rounded-2xl border-2 border-teal bg-white p-5"><h3 className="text-lg">{tr(p.title, l)}</h3><p className="m-0">{tr(p.body, l)}</p>
                    {p.ends_on && <p className="note mb-0 mt-2">{d.until} {new Date(p.ends_on + 'T12:00:00').toLocaleDateString(l === 'en' ? 'en-GB' : l === 'kk' ? 'kk-KZ' : 'ru-RU')}</p>}</div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      <section className="band pt-0" id="slots"><div className="wrap"><h2>{d.schedule}</h2><ScheduleBoard slots={slots} courses={courses} l={l} wa={c.whatsapp} /></div></section>
    </>
  );
}
