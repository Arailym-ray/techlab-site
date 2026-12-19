import { requireStaff } from '@/lib/admin-auth';
import { supabaseServer } from '@/lib/supabase/server';
import { ApplicationsTable } from '@/components/admin/ApplicationsTable';

const STATUSES: [string, string][] = [['new', 'Новая'], ['in_progress', 'В работе'], ['enrolled', 'Записан'], ['done', 'Завершена'], ['cancelled', 'Отмена']];

export default async function Applications({ searchParams }: { searchParams: { status?: string; course?: string; q?: string; id?: string; wait?: string } }) {
  await requireStaff();
  const sb = supabaseServer();
  let q = sb.from('applications').select('*').order('created_at', { ascending: false }).limit(300);
  if (searchParams.id) q = q.eq('id', searchParams.id);
  if (searchParams.status) q = q.eq('status', searchParams.status);
  if (searchParams.course) q = q.eq('course_id', searchParams.course);
  if (searchParams.wait) q = q.eq('waitlist', true);
  if (searchParams.q) {
    const s = searchParams.q.replace(/[%,()]/g, ' ').trim();
    const digits = s.replace(/\D/g, '');
    q = q.or(`parent_name.ilike.%${s}%${digits.length >= 4 ? `,phone.ilike.%${digits}%` : ''}`);
  }
  const [{ data: apps }, { data: courses }, { data: slots }] = await Promise.all([
    q, sb.from('courses').select('id,name').order('sort'), sb.from('slots').select('id,course_id,weekday,start_time,capacity,taken'),
  ]);
  return (
    <>
      <h1 className="text-3xl">Заявки</h1>
      <form className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <label className="field">Поиск<input name="q" className="input" defaultValue={searchParams.q} placeholder="Имя или телефон" /></label>
        <label className="field">Статус<select name="status" className="input" defaultValue={searchParams.status || ''}><option value="">Все</option>{STATUSES.map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        <label className="field">Курс<select name="course" className="input" defaultValue={searchParams.course || ''}><option value="">Все</option>{(courses ?? []).map((c) => <option key={c.id} value={c.id}>{c.name?.ru}</option>)}</select></label>
        <label className="flex items-center gap-2 self-end pb-3 text-sm font-bold"><input type="checkbox" name="wait" value="1" defaultChecked={!!searchParams.wait} className="h-5 w-5" />Лист ожидания</label>
        <button className="btn self-end">Показать</button>
      </form>
      <ApplicationsTable apps={apps ?? []} courses={courses ?? []} slots={slots ?? []} statuses={STATUSES} />
    </>
  );
}
