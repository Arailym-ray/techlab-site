import 'server-only';
import { redirect } from 'next/navigation';
import { supabaseServer } from './supabase/server';
import { hasSupabase } from './supabase/env';

export type Staff = { id: string; email: string; role: 'admin' | 'manager'; full_name: string | null };

/** Пускает только сотрудников из таблицы profiles; остальных отправляет на вход. */
export async function requireStaff(adminOnly = false): Promise<Staff> {
  if (!hasSupabase) throw new Error('Supabase не настроен: заполните NEXT_PUBLIC_SUPABASE_URL и NEXT_PUBLIC_SUPABASE_ANON_KEY');
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/admin/login');
  const { data: p } = await sb.from('profiles').select('role, full_name').eq('id', user.id).maybeSingle();
  if (!p) redirect('/admin/login?denied=1');
  if (adminOnly && p.role !== 'admin') redirect('/admin');
  return { id: user.id, email: user.email || '', role: p.role, full_name: p.full_name };
}
