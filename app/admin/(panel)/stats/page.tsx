import { requireStaff } from '@/lib/admin-auth';
import { supabaseServer } from '@/lib/supabase/server';

const ST: Record<string, string> = { new: 'Новая', in_progress: 'В работе', enrolled: 'Записан', done: 'Завершена', cancelled: 'Отмена' };

function Bars({ title, rows }: { title: string; rows: [string, number][] }) {
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 className="text-xl">{title}</h2>
      {rows.length ? rows.map(([k, v]) => (
        <div key={k} className="mb-2 grid grid-cols-[minmax(0,10em)_1fr_3em] items-center gap-3 text-sm">
          <span className="truncate">{k}</span><span className="h-3 rounded bg-teal" style={{ width: `${(v / max) * 100}%` }} /><b className="text-right tabular-nums">{v}</b>
        </div>
      )) : <p className="muted">Нет данных</p>}
    </section>
  );
}

export default async function Stats({ searchParams }: { searchParams: { days?: string } }) {
  await requireStaff();
  const days = [7, 30, 90, 365].includes(+searchParams.days!) ? +searchParams.days! : 30;
  const sb = supabaseServer();
  const since = new Date(Date.now() - days * 864e5).toISOString();
  const [{ data: apps }, { data: courses }] = await Promise.all([
    sb.from('applications').select('status,course_id,source,waitlist').gte('created_at', since),
    sb.from('courses').select('id,name'),
  ]);
  const count = (f: (a: any) => string) => Object.entries((apps ?? []).reduce<Record<string, number>>((m, a) => { const k = f(a); m[k] = (m[k] || 0) + 1; return m; }, {})).sort((a, b) => b[1] - a[1]);
  const cn = (id: string) => courses?.find((c) => c.id === id)?.name?.ru || 'Без курса';
  const total = apps?.length ?? 0, enrolled = apps?.filter((a) => a.status === 'enrolled' || a.status === 'done').length ?? 0;
  return (
    <>
      <h1 className="text-3xl">Статистика заявок</h1>
      <div className="mb-5 flex flex-wrap gap-2">{[7, 30, 90, 365].map((d) => <a key={d} href={`?days=${d}`} className={d === days ? 'btn min-h-[40px]' : 'btn-ghost min-h-[40px]'}>{d} дн.</a>)}</div>
      <div className="mb-5 flex flex-wrap gap-8">
        <div><b className="block font-head text-4xl">{total}</b>заявок за {days} дн.</div>
        <div><b className="block font-head text-4xl">{enrolled}</b>записано</div>
        <div><b className="block font-head text-4xl">{total ? Math.round((enrolled / total) * 100) : 0}%</b>конверсия в запись</div>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Bars title="По статусам" rows={count((a) => ST[a.status] || a.status)} />
        <Bars title="По курсам" rows={count((a) => cn(a.course_id))} />
        <Bars title="Источники переходов" rows={count((a) => a.source || 'direct')} />
      </div>
      <p className="note mt-4">События просмотров курсов и переходов в WhatsApp смотрите в Google Analytics 4 после его подключения.</p>
    </>
  );
}
