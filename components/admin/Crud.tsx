'use client';
import { useMemo, useState } from 'react';
import { TABLES, type Field } from '@/lib/admin-config';
import { supabaseBrowser } from '@/lib/supabase/browser';
import { refreshSite } from '@/app/admin/actions';

type Row = Record<string, any>;
const LS = [['ru', 'RU'], ['kk', 'KZ'], ['en', 'EN']] as const;

function blank(fields: Field[]): Row {
  const r: Row = {};
  fields.forEach((f) => { r[f.key] = f.type === 'bool' ? (['published', 'active'].includes(f.key)) : f.type === 'multi' ? ['offline'] : f.key === 'capacity' ? 5 : f.key === 'taken' ? 0 : null; });
  return r;
}

function show(f: Field, v: any, refs: Record<string, [string, string][]>) {
  if (v == null || v === '') return '—';
  if (f.type === 'bool') return v ? 'Да' : 'Нет';
  if (f.type === 'i18n' || f.type === 'i18nText') return v.ru || '—';
  if (f.type === 'ref') return refs[f.ref!]?.find(([id]) => id === v)?.[1] || '—';
  if (f.type === 'select') return f.options?.find(([k]) => k === String(v))?.[1] || v;
  if (f.type === 'image') return 'есть фото';
  if (f.type === 'time') return String(v).slice(0, 5);
  return String(v);
}

export function Crud({ tableKey, initial, refOptions }: { tableKey: string; initial: Row[]; refOptions: Record<string, [string, string][]> }) {
  const conf = TABLES[tableKey];
  const [rows, setRows] = useState(initial), [edit, setEdit] = useState<Row | null>(null), [err, setErr] = useState(''), [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState('');
  const listFields = conf.fields.filter((f) => f.list);
  const refFilter = conf.fields.find((f) => f.key === 'course_id');
  const shown = useMemo(() => rows.filter((r) => !filter || r.course_id === filter), [rows, filter]);
  const sb = supabaseBrowser();

  function check(r: Row) {
    for (const f of conf.fields) {
      const v = r[f.key];
      if (f.required && (v == null || v === '' || (f.type.startsWith('i18n') && !v?.ru))) return `Заполните поле «${f.label}»${f.type.startsWith('i18n') ? ' (RU)' : ''}`;
    }
    if ('age_min' in r && r.age_min != null && r.age_max != null && r.age_min > r.age_max) return 'Возраст «от» больше, чем «до»';
    if (tableKey === 'promotions' && ['promo', 'gift'].includes(r.kind) && (!r.starts_on || !r.ends_on)) return 'Для временного предложения обязательны даты начала и окончания';
    if (tableKey === 'slots' && r.taken > r.capacity) return 'Занятых мест больше, чем мест в группе';
    if (r.slug && !/^[a-z0-9-]+$/.test(r.slug)) return 'Адрес страницы: только латиница, цифры и дефис';
    return '';
  }

  async function save() {
    if (!edit) return;
    const e = check(edit); if (e) { setErr(e); return; }
    setBusy(true); setErr('');
    const { id, ...data } = edit;
    const q = id ? sb.from(conf.table).update(data).eq('id', id) : sb.from(conf.table).insert(data);
    const { data: saved, error } = await q.select().single();
    setBusy(false);
    if (error) { setErr(error.message); return; }
    setRows((rs) => (id ? rs.map((r) => (r.id === id ? saved : r)) : [...rs, saved]));
    setEdit(null); refreshSite();
  }

  async function remove(r: Row) {
    if (!window.confirm(`Удалить «${conf.label(r) || 'запись'}»? Это действие нельзя отменить.`)) return;
    const { error } = await sb.from(conf.table).delete().eq('id', r.id);
    if (error) { setErr(error.message); return; }
    setRows((rs) => rs.filter((x) => x.id !== r.id)); refreshSite();
  }

  async function upload(f: Field, file: File) {
    setBusy(true); setErr('');
    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const path = `${conf.table}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await sb.storage.from('media').upload(path, file, { contentType: file.type, upsert: false });
    setBusy(false);
    if (error) { setErr('Не удалось загрузить фото: ' + error.message); return; }
    setEdit((e) => ({ ...e!, [f.key]: sb.storage.from('media').getPublicUrl(path).data.publicUrl }));
  }

  const set = (k: string, v: any) => setEdit((e) => ({ ...e!, [k]: v }));
  const setL = (k: string, l: string, v: any) => setEdit((e) => ({ ...e!, [k]: { ...(e![k] || {}), [l]: v } }));

  function input(f: Field) {
    const v = edit![f.key], id = `fld-${f.key}`;
    switch (f.type) {
      case 'bool': return <label key={f.key} className="flex items-center gap-2.5 text-sm font-bold"><input id={id} type="checkbox" className="h-5 w-5" checked={!!v} onChange={(e) => set(f.key, e.target.checked)} />{f.label}</label>;
      case 'i18n': case 'i18nText': case 'i18nList':
        return (
          <fieldset key={f.key} className="grid gap-2 rounded-xl border border-slate-200 p-3"><legend className="px-1 text-sm font-bold">{f.label}{f.required && ' *'}</legend>
            {LS.map(([l, L]) => (
              <label key={l} className="grid grid-cols-[34px_1fr] items-start gap-2 text-xs font-bold text-slate-500">{L}
                {f.type === 'i18n'
                  ? <input id={`${id}-${l}`} className="input" value={v?.[l] || ''} onChange={(e) => setL(f.key, l, e.target.value)} />
                  : <textarea id={`${id}-${l}`} className="input min-h-[80px]" value={f.type === 'i18nList' ? (v?.[l] || []).join('\n') : v?.[l] || ''}
                      onChange={(e) => setL(f.key, l, f.type === 'i18nList' ? e.target.value.split('\n') : e.target.value)}
                      onBlur={(e) => f.type === 'i18nList' && setL(f.key, l, e.target.value.split('\n').map((s) => s.trim()).filter(Boolean))} />}
              </label>
            ))}
          </fieldset>
        );
      case 'select': return <label key={f.key} className="field">{f.label}<select id={id} className="input" value={v ?? ''} onChange={(e) => set(f.key, f.key === 'weekday' ? +e.target.value : e.target.value)}><option value="" />{f.options!.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></label>;
      case 'multi': return <fieldset key={f.key} className="flex flex-wrap gap-4 text-sm font-bold"><legend className="mb-1">{f.label}</legend>{f.options!.map(([k, t]) => <label key={k} className="flex items-center gap-2"><input type="checkbox" className="h-5 w-5" checked={(v || []).includes(k)} onChange={(e) => set(f.key, e.target.checked ? [...(v || []), k] : (v || []).filter((x: string) => x !== k))} />{t}</label>)}</fieldset>;
      case 'ref': return <label key={f.key} className="field">{f.label}<select id={id} className="input" value={v ?? ''} onChange={(e) => set(f.key, e.target.value || null)}><option value="">—</option>{(refOptions[f.ref!] || []).map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></label>;
      case 'int': return <label key={f.key} className="field">{f.label}<input id={id} className="input" type="number" inputMode="numeric" value={v ?? ''} onChange={(e) => set(f.key, e.target.value === '' ? null : parseInt(e.target.value))} /></label>;
      case 'date': return <label key={f.key} className="field">{f.label}<input id={id} className="input" type="date" value={v ?? ''} onChange={(e) => set(f.key, e.target.value || null)} /></label>;
      case 'time': return <label key={f.key} className="field">{f.label}<input id={id} className="input" type="time" value={v ? String(v).slice(0, 5) : ''} onChange={(e) => set(f.key, e.target.value || null)} /></label>;
      case 'color': return <label key={f.key} className="field">{f.label}<input id={id} className="input h-12 p-1" type="color" value={v || '#009DA8'} onChange={(e) => set(f.key, e.target.value)} /></label>;
      case 'image':
        return (
          <div key={f.key} className="field">{f.label}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {v && <img src={v} alt="" className="h-32 w-auto rounded-lg object-cover" />}
            <div className="flex flex-wrap gap-2"><input id={id} type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => e.target.files?.[0] && upload(f, e.target.files[0])} className="text-sm font-normal" />
              {v && <button type="button" className="text-sm underline" onClick={() => set(f.key, null)}>Убрать фото</button>}</div>
          </div>
        );
      default: return <label key={f.key} className="field">{f.label}<input id={id} className="input" type={f.type === 'url' ? 'url' : 'text'} value={v ?? ''} onChange={(e) => set(f.key, e.target.value || null)} /></label>;
    }
  }

  return (
    <>
      <div className="mb-4 flex flex-wrap items-end gap-3">
        <button className="btn" onClick={() => { setErr(''); setEdit({ ...blank(conf.fields), ...(filter ? { course_id: filter } : {}) }); }}>Добавить</button>
        {refFilter && <label className="field">Курс<select className="input" value={filter} onChange={(e) => setFilter(e.target.value)}><option value="">Все</option>{(refOptions.courses || []).map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></label>}
      </div>
      {err && !edit && <p className="mb-3 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">{err}</p>}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead className="bg-navy text-white"><tr>{listFields.map((f) => <th key={f.key} className="p-3">{f.label.split(' (')[0]}</th>)}<th className="p-3" /></tr></thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.id} className="border-t border-slate-200">
                {listFields.map((f) => <td key={f.key} className="p-3">{show(f, r[f.key], refOptions)}</td>)}
                <td className="whitespace-nowrap p-3 text-right"><button className="font-bold text-brand underline" onClick={() => { setErr(''); setEdit({ ...r }); }}>Изменить</button> <button className="ml-3 text-red-600 underline" onClick={() => remove(r)}>Удалить</button></td>
              </tr>
            ))}
            {!shown.length && <tr><td colSpan={listFields.length + 1} className="p-6 text-center text-slate-500">Пока пусто — нажмите «Добавить».</td></tr>}
          </tbody>
        </table>
      </div>
      {edit && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-3" role="dialog" aria-modal="true" onKeyDown={(e) => e.key === 'Escape' && setEdit(null)}>
          <div className="grid max-h-[92vh] w-full max-w-2xl gap-3.5 overflow-y-auto rounded-2xl bg-white p-5">
            <h2 className="m-0 text-xl">{edit.id ? 'Изменить' : 'Добавить'} · {conf.title}</h2>
            {conf.fields.map(input)}
            {err && <p className="m-0 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">{err}</p>}
            <div className="sticky bottom-0 flex gap-2 bg-white pt-2"><button className="btn" onClick={save} disabled={busy}>{busy ? 'Сохраняем…' : 'Сохранить'}</button><button className="btn-ghost" onClick={() => setEdit(null)}>Отмена</button></div>
          </div>
        </div>
      )}
    </>
  );
}
