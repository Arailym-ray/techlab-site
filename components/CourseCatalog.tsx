'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ageText, lessonText } from '@/lib/format';
import { getDict, tr, trList, type Locale } from '@/lib/i18n';
import type { Course } from '@/lib/types';
import { Robot } from './Robot';

const AGES = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17];

/** Каталог с подбором по возрасту. mode="chips" — для главной, "filters" — для страницы курсов. */
export function CourseCatalog({ courses, l, mode, initialAge = 0, waHref }: { courses: Course[]; l: Locale; mode: 'chips' | 'filters'; initialAge?: number; waHref: string }) {
  const d = getDict(l);
  const [age, setAge] = useState(initialAge), [dir, setDir] = useState(''), [fmt, setFmt] = useState('');
  const list = useMemo(() => courses.filter((c) => (!age || (age >= c.age_min && age <= c.age_max)) && (!dir || c.direction === dir) && (!fmt || c.formats.includes(fmt as 'online'))), [courses, age, dir, fmt]);
  const note = courses.find((c) => c.age_note);
  return (
    <>
      {mode === 'chips' ? (
        <div className="-mx-4 mb-6 flex flex-wrap items-center gap-x-5 gap-y-3 bg-teal px-4 py-5 text-white sm:mx-0 sm:rounded-2xl sm:px-6">
          <h3 className="m-0 text-lg">{d.ageQuestion}</h3>
          <div className="flex flex-wrap gap-2" role="group">
            {[0, ...AGES].map((a) => (
              <button key={a} aria-pressed={age === a} onClick={() => setAge(a)}
                className="min-h-[44px] min-w-[48px] rounded-full bg-white/15 px-3.5 font-bold aria-pressed:bg-white aria-pressed:text-navy">{a || d.all}</button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mb-6 grid gap-3 sm:grid-cols-3">
          <label className="field">{d.fAge}<select id="f-age" className="input" value={age} onChange={(e) => setAge(+e.target.value)}><option value={0}>{d.anyAge}</option>{AGES.map((a) => <option key={a} value={a}>{a} {d.years}</option>)}</select></label>
          <label className="field">{d.fDir}<select id="f-dir" className="input" value={dir} onChange={(e) => setDir(e.target.value)}><option value="">{d.all}</option>{Object.entries(d.dir).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          <label className="field">{d.fFmt}<select id="f-fmt" className="input" value={fmt} onChange={(e) => setFmt(e.target.value)}><option value="">{d.all}</option>{Object.entries(d.fmt).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        </div>
      )}
      <div className="grid gap-[18px] [grid-template-columns:repeat(auto-fill,minmax(250px,1fr))]">
        {list.length ? list.map((c) => (
          <article key={c.id} className="card">
            <div className="grid h-[130px] place-items-center bg-cover bg-center" style={{ background: c.photo_url ? `center/cover url(${JSON.stringify(c.photo_url)})` : `${c.color || '#009DA8'}22` }}>
              {!c.photo_url && <Robot color={c.color || '#009DA8'} />}
            </div>
            <div className="flex flex-1 flex-col gap-2 p-[18px]">
              <h3 className="m-0 text-[19px]">{tr(c.name, l)}</h3>
              <div className="flex flex-wrap gap-1.5"><span className="tag-sun">{ageText(c, l)}</span><span className="tag">{lessonText(c, l)}</span><span className="tag">{c.formats.map((f) => d.fmt[f]).join(' · ')}</span></div>
              <p className="muted m-0">{trList(c.skills, l).join(', ')}</p>
              <div className="mt-auto flex gap-2 pt-2">
                <Link href={`/${l}/courses/${c.slug}`} className="btn-ghost min-h-[44px] flex-1 px-3 text-[15px]">{d.details}</Link>
                <Link href={`/${l}/contacts?course=${c.slug}#apply`} className="btn min-h-[44px] flex-1 px-3 text-[15px]">{d.book}</Link>
              </div>
            </div>
          </article>
        )) : (
          <div className="col-span-full rounded-2xl border-2 border-dashed border-slate-300 p-7 text-center">{d.empty} <a href={waHref} target="_blank" rel="noopener">WhatsApp</a></div>
        )}
      </div>
      {note && <p className="note mt-3">* {tr(note.age_note, l)}</p>}
    </>
  );
}
