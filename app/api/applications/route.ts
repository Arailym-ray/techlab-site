import { createHash } from 'crypto';
import { NextResponse, type NextRequest } from 'next/server';
import { supabaseService } from '@/lib/supabase/server';
import { notifyManager } from '@/lib/telegram';
import { applicationSchema } from '@/lib/validation';

export const dynamic = 'force-dynamic';
const DAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const bad = (status: number, field?: string) => NextResponse.json({ ok: false, field }, { status });

export async function POST(req: NextRequest) {
  // Принимаем только запросы со своего сайта
  const origin = req.headers.get('origin');
  if (origin && new URL(origin).host !== req.headers.get('host')) return bad(403);

  let body: unknown;
  try { body = await req.json(); } catch { return bad(400); }
  const parsed = applicationSchema.safeParse(body);
  if (!parsed.success) return bad(422, String(parsed.error.issues[0]?.path[0] ?? ''));
  const a = parsed.data;

  // Антиспам: заполненное скрытое поле или отправка быстрее 3 секунд — молча «принимаем» и ничего не сохраняем
  if (a.website || (a.started_at && Date.now() - a.started_at < 3000)) return NextResponse.json({ ok: true });

  let sb: ReturnType<typeof supabaseService>;
  try { sb = supabaseService(); } catch { return bad(503); }
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.ip || 'unknown';
  const ip_hash = createHash('sha256').update(ip + (process.env.IP_HASH_SALT || '')).digest('hex').slice(0, 32);
  const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
  const { count } = await sb.from('applications').select('id', { count: 'exact', head: true }).eq('ip_hash', ip_hash).gte('created_at', since);
  if ((count ?? 0) >= 3) return bad(429);

  const { data: course } = await sb.from('courses').select('id,name,age_min,age_max').eq('id', a.course_id).eq('published', true).maybeSingle();
  if (!course) return bad(422, 'course_id');
  if (a.child_age < course.age_min || a.child_age > course.age_max) return bad(422, 'course_id');

  let waitlist = false, slotText: string | null = null;
  if (a.slot_id) {
    const { data: slot } = await sb.from('slots').select('id,course_id,weekday,start_time,capacity,taken,active').eq('id', a.slot_id).maybeSingle();
    if (!slot || !slot.active || slot.course_id !== course.id) return bad(422, 'slot_id');
    waitlist = slot.taken >= slot.capacity; // в заполненную группу запись недоступна — только лист ожидания
    slotText = `${DAYS[slot.weekday - 1]} ${String(slot.start_time).slice(0, 5)}`;
  }

  const { data: row, error } = await sb.from('applications').insert({
    parent_name: a.parent_name, phone: a.phone, child_age: a.child_age, course_id: course.id, slot_id: a.slot_id ?? null,
    waitlist, comment: a.comment || null, locale: a.locale, source: a.source || null, ip_hash,
  }).select('id').single();
  if (error) { console.error('[applications]', error.message); return bad(500); }

  await notifyManager([
    ['Курс', (course.name as Record<string, string>)?.ru],
    ['Время', slotText ? `${slotText}${waitlist ? ' — ЛИСТ ОЖИДАНИЯ' : ''}` : 'любое'],
    ['Родитель', a.parent_name],
    ['Телефон', `+${a.phone}`],
    ['Возраст ребёнка', a.child_age],
    ['Комментарий', a.comment],
    ['Язык', a.locale], ['Источник', a.source],
    ['Открыть', process.env.NEXT_PUBLIC_SITE_URL ? `${process.env.NEXT_PUBLIC_SITE_URL}/admin?id=${row.id}` : null],
  ]);

  return NextResponse.json({ ok: true, waitlist });
}
