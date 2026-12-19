'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { track } from '@/lib/analytics';
import { hhmm, waLink } from '@/lib/format';
import { getDict, tr, type Locale } from '@/lib/i18n';
import type { Course, Slot } from '@/lib/types';
import { WaLink } from './WhatsApp';

type Errors = Partial<Record<'parent_name' | 'phone' | 'child_age' | 'course_id' | 'consent' | 'form', string>>;
const EMPTY = { parent_name: '', phone: '', child_age: '', course_id: '', slot_id: '', comment: '', consent: false, website: '' };

export function ApplicationForm({ courses, slots, l, wa, initialCourse, initialSlot }: { courses: Course[]; slots: Slot[]; l: Locale; wa: string; initialCourse?: string; initialSlot?: string }) {
  const d = getDict(l);
  const [v, setV] = useState(() => {
    const c = courses.find((x) => x.slug === initialCourse);
    const s = slots.find((x) => x.id === initialSlot && (!c || x.course_id === c.id));
    return { ...EMPTY, course_id: c?.id || s?.course_id || '', slot_id: s?.id || '' };
  });
  const [err, setErr] = useState<Errors>({}), [state, setState] = useState<'idle' | 'sending' | 'ok' | 'wait'>('idle');
  const started = useRef(Date.now());
  const course = courses.find((c) => c.id === v.course_id);
  const courseSlots = useMemo(() => slots.filter((s) => s.course_id === v.course_id), [slots, v.course_id]);
  const slot = courseSlots.find((s) => s.id === v.slot_id);
  const full = slot ? slot.capacity - slot.taken <= 0 : false;
  const set = (k: keyof typeof EMPTY, val: string | boolean) => setV((p) => ({ ...p, [k]: val, ...(k === 'course_id' ? { slot_id: '' } : {}) }));

  useEffect(() => { // восстановить черновик после перезагрузки страницы
    try { const s = sessionStorage.getItem('tl-apply'); if (s && !initialCourse && !initialSlot) setV((p) => ({ ...p, ...JSON.parse(s), consent: false })); } catch {}
  }, [initialCourse, initialSlot]);
  useEffect(() => { try { sessionStorage.setItem('tl-apply', JSON.stringify({ ...v, consent: false })); } catch {} }, [v]);

  function validate(): Errors {
    const e: Errors = {}, age = +v.child_age, digits = v.phone.replace(/\D/g, '');
    if (v.parent_name.trim().length < 2) e.parent_name = d.eName;
    if (!/^[78]\d{10}$|^7\d{9}$/.test(digits)) e.phone = d.ePhone;
    if (!(age >= 5 && age <= 17)) e.child_age = d.eAge;
    if (!course) e.course_id = d.eCourse; else if (age && (age < course.age_min || age > course.age_max)) e.course_id = d.eAgeCourse;
    if (!v.consent) e.consent = d.eConsent;
    return e;
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate(); setErr(e);
    if (Object.keys(e).length) { document.getElementById(`a-${Object.keys(e)[0]}`)?.focus(); return; }
    setState('sending');
    const qs = new URLSearchParams(location.search);
    const source = qs.get('utm_source') || (document.referrer ? new URL(document.referrer).hostname : 'direct');
    try {
      const r = await fetch('/api/applications', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...v, locale: l, source, started_at: started.current }) });
      const j = await r.json().catch(() => ({}));
      if (r.status === 429) { setErr({ form: d.eRate }); setState('idle'); return; }
      if (!r.ok) { setErr({ form: j.field === 'course_id' ? d.eAgeCourse : d.retry }); setState('idle'); return; }
      track('submit_application', { course: course?.slug });
      setState(j.waitlist ? 'wait' : 'ok'); setV(EMPTY); started.current = Date.now();
      try { sessionStorage.removeItem('tl-apply'); } catch {}
    } catch { setErr({ form: d.retry }); setState('idle'); }
  }

  const waText = d.waMsg(course ? tr(course.name, l) : 'TECHLAB', v.child_age || undefined);
  const E = ({ k }: { k: keyof Errors }) => (err[k] ? <span className="text-[13px] font-semibold text-red-600">{err[k]}</span> : null);

  return (
    <form id="apply" onSubmit={submit} noValidate className="grid scroll-mt-24 gap-3.5 rounded-[20px] border border-slate-200 bg-white p-5 md:p-7">
      <h2 className="m-0 text-2xl">{d.formTitle}</h2>
      <label className="field">{d.fParent}<input id="a-parent_name" className="input" autoComplete="name" value={v.parent_name} onChange={(e) => set('parent_name', e.target.value)} aria-invalid={!!err.parent_name} /><E k="parent_name" /></label>
      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className="field">{d.fPhone}<input id="a-phone" className="input" type="tel" inputMode="tel" autoComplete="tel" placeholder="+7 7__ ___ __ __" value={v.phone} onChange={(e) => set('phone', e.target.value)} aria-invalid={!!err.phone} /><E k="phone" /></label>
        <label className="field">{d.fChildAge}<select id="a-child_age" className="input" value={v.child_age} onChange={(e) => set('child_age', e.target.value)} aria-invalid={!!err.child_age}><option value="" />{[5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map((a) => <option key={a}>{a}</option>)}</select><E k="child_age" /></label>
      </div>
      <label className="field">{d.fCourse}<select id="a-course_id" className="input" value={v.course_id} onChange={(e) => set('course_id', e.target.value)} aria-invalid={!!err.course_id}><option value="" />{courses.map((c) => <option key={c.id} value={c.id}>{tr(c.name, l)} · {c.age_min}–{c.age_max}</option>)}</select><E k="course_id" /></label>
      <label className="field">{d.fTime}<select id="a-slot_id" className="input" value={v.slot_id} onChange={(e) => set('slot_id', e.target.value)} disabled={!courseSlots.length}>
        <option value="">{d.anyTime}</option>
        {courseSlots.map((s) => <option key={s.id} value={s.id}>{d.days[s.weekday - 1]} {hhmm(s.start_time)} · {s.kind === 'trial' ? d.trial : d.regular}{s.capacity - s.taken <= 0 ? ` (${d.waitlist})` : ''}</option>)}
      </select>{full && <span className="text-[13px] font-semibold text-amber-700">{d.eFull}</span>}</label>
      <label className="field">{d.fComment}<textarea id="a-comment" className="input min-h-[90px]" value={v.comment} onChange={(e) => set('comment', e.target.value)} maxLength={1000} /></label>
      <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" name="website" value={v.website} onChange={(e) => set('website', e.target.value)} />
      <label className="flex items-start gap-2.5 text-sm"><input id="a-consent" type="checkbox" className="mt-0.5 h-[22px] w-[22px] flex-none" checked={v.consent} onChange={(e) => set('consent', e.target.checked)} />
        <span>{d.consent} <Link href={`/${l}/privacy`} className="underline">{d.privacy}</Link></span></label><E k="consent" />
      <div className="flex flex-wrap gap-2.5">
        <button className="btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? d.sending : d.send}</button>
        <WaLink href={waLink(wa, waText)} className="btn-teal">{d.sendWa}</WaLink>
      </div>
      <div aria-live="polite">
        {err.form && <p className="m-0 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">{err.form}</p>}
        {state === 'ok' && <p className="m-0 rounded-xl bg-emerald-50 p-3 font-semibold text-emerald-800">{d.ok}</p>}
        {state === 'wait' && <p className="m-0 rounded-xl bg-amber-50 p-3 font-semibold text-amber-800">{d.okWait}</p>}
      </div>
    </form>
  );
}
