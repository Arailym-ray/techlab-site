'use client';
import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/browser';
import { refreshSite } from '@/app/admin/actions';

const DAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
type App = Record<string, any>;

export function ApplicationsTable({ apps, courses, slots, statuses }: { apps: App[]; courses: App[]; slots: App[]; statuses: [string, string][] }) {
  const [rows, setRows] = useState(apps), [msg, setMsg] = useState<Record<string, string>>({});
  const cName = (id: string) => courses.find((c) => c.id === id)?.name?.ru || '—';
  const slot = (id: string) => slots.find((s) => s.id === id);
  async function save(id: string, patch: App) {
    setMsg((m) => ({ ...m, [id]: 'Сохраняем…' }));
    const { data, error } = await supabaseBrowser().from('applications').update(patch).eq('id', id).select().single();
    if (error) { setMsg((m) => ({ ...m, [id]: error.message.includes('свободных мест') ? 'В группе нет свободных мест' : 'Ошибка: ' + error.message })); return; }
    setRows((r) => r.map((x) => (x.id === id ? data : x))); setMsg((m) => ({ ...m, [id]: 'Сохранено' }));
    if ('status' in patch) refreshSite(); // места в расписании на сайте
  }
  if (!rows.length) return <p className="rounded-2xl border-2 border-dashed border-slate-300 p-8 text-center">Заявок пока нет.</p>;
  return (
    <div className="grid gap-3">
      {rows.map((a) => {
        const s = a.slot_id && slot(a.slot_id);
        return (
          <article key={a.id} className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 lg:grid-cols-[1.2fr_1fr_1.2fr]">
            <div>
              <b className="text-lg">{a.parent_name}</b> {a.waitlist && <span className="tag-sun ml-1">лист ожидания</span>}
              <div><a href={`tel:+${a.phone}`} className="font-semibold">+{a.phone}</a> · <a href={`https://wa.me/${a.phone}`} target="_blank" rel="noopener">WhatsApp</a></div>
              <div className="note">{new Date(a.created_at).toLocaleString('ru-RU', { timeZone: 'Asia/Almaty' })} · {a.locale?.toUpperCase()} · {a.source || 'direct'}</div>
            </div>
            <div className="text-sm">
              <b>{cName(a.course_id)}</b>, ребёнку {a.child_age} лет<br />
              {s ? `${DAYS[s.weekday - 1]} ${String(s.start_time).slice(0, 5)} · мест ${Math.max(s.capacity - s.taken, 0)} из ${s.capacity}` : 'Время: любое'}
              {a.comment && <p className="muted m-0 mt-1 whitespace-pre-line">«{a.comment}»</p>}
            </div>
            <div className="grid gap-2">
              <select className="input" value={a.status} onChange={(e) => save(a.id, { status: e.target.value })} aria-label="Статус">
                {statuses.map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
              <textarea className="input min-h-[60px] text-sm" defaultValue={a.manager_note || ''} placeholder="Комментарий менеджера"
                onBlur={(e) => e.target.value !== (a.manager_note || '') && save(a.id, { manager_note: e.target.value })} aria-label="Комментарий менеджера" />
              {msg[a.id] && <span className="note">{msg[a.id]}</span>}
            </div>
          </article>
        );
      })}
    </div>
  );
}
