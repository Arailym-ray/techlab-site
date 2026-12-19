'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { hhmm, lessonText, money, waLink } from '@/lib/format';
import { getDict, tr, type Locale } from '@/lib/i18n';
import type { Course, Slot } from '@/lib/types';
import { WaLink } from './WhatsApp';

export function ScheduleBoard({ slots, courses, l, wa, fixedCourse }: { slots: Slot[]; courses: Course[]; l: Locale; wa: string; fixedCourse?: string }) {
  const d = getDict(l), byId = useMemo(() => new Map(courses.map((c) => [c.id, c])), [courses]);
  const [course, setCourse] = useState(fixedCourse || ''), [age, setAge] = useState(0), [day, setDay] = useState(''), [kind, setKind] = useState('');
  const list = slots.filter((s) => {
    const c = byId.get(s.course_id);
    return c && (!course || s.course_id === course) && (!age || (age >= c.age_min && age <= c.age_max)) && (!day || s.weekday === +day) && (!kind || s.kind === kind);
  });
  return (
    <>
      {!fixedCourse && (
        <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="field">{d.fCourse}<select id="s-course" className="input" value={course} onChange={(e) => setCourse(e.target.value)}><option value="">{d.all}</option>{courses.map((c) => <option key={c.id} value={c.id}>{tr(c.name, l)}</option>)}</select></label>
          <label className="field">{d.fAge}<select id="s-age" className="input" value={age} onChange={(e) => setAge(+e.target.value)}><option value={0}>{d.anyAge}</option>{[5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map((a) => <option key={a} value={a}>{a}</option>)}</select></label>
          <label className="field">{d.fDay}<select id="s-day" className="input" value={day} onChange={(e) => setDay(e.target.value)}><option value="">{d.all}</option>{d.days.map((x, i) => <option key={i} value={i + 1}>{x}</option>)}</select></label>
          <label className="field">{d.fType}<select id="s-kind" className="input" value={kind} onChange={(e) => setKind(e.target.value)}><option value="">{d.all}</option><option value="trial">{d.trial}</option><option value="regular">{d.regular}</option></select></label>
        </div>
      )}
      <div className="grid gap-2.5">
        {list.length ? list.map((s) => {
          const c = byId.get(s.course_id)!, left = Math.max(s.capacity - s.taken, 0), name = tr(c.name, l);
          const trial = s.trial_free || c.trial_free ? d.free : money(c.trial_price ?? 2500);
          return (
            <div key={s.id} className="grid items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-[110px_1fr_auto]">
              <div><b className="block font-head text-lg">{d.days[s.weekday - 1]} {hhmm(s.start_time)}</b><span className="text-sm text-slate-500">{lessonText(c, l)}</span></div>
              <div>
                <div className="font-bold">{name} <span className="tag ml-1">{s.kind === 'trial' ? d.trial : d.regular}</span></div>
                <div className="text-sm text-slate-500">{c.age_min}–{c.age_max} {d.years} · {d.cTrial}: {trial} · <span className={left ? 'font-bold text-[#00747c]' : 'font-bold text-red-600'}>{left ? `${d.seatsLeft}: ${left}` : d.full}</span></div>
              </div>
              {left ? <Link className="btn min-h-[44px] text-[15px]" href={`/${l}/contacts?course=${c.slug}&slot=${s.id}#apply`}>{d.book}</Link>
                : <Link className="btn-ghost min-h-[44px] text-[15px]" href={`/${l}/contacts?course=${c.slug}&slot=${s.id}#apply`}>{d.waitlist}</Link>}
            </div>
          );
        }) : (
          <div className="rounded-2xl border-2 border-dashed border-slate-300 p-7 text-center">{d.noSlots} <WaLink href={waLink(wa)}>WhatsApp</WaLink></div>
        )}
      </div>
    </>
  );
}
