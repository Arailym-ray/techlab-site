import 'server-only';
import { createServerClient } from '@supabase/ssr';
import { createClient as createPlain } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import { SUPABASE_ANON, SUPABASE_URL } from './env';

/** Клиент с сессией сотрудника (cookies) — для админ-панели. */
export function supabaseServer() {
  const store = cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_ANON, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => { try { list.forEach(({ name, value, options }) => store.set(name, value, options)); } catch { /* вызов из Server Component */ } },
    },
  });
}

/** Анонимный клиент без cookies — для публичных страниц (кешируется). */
export function supabasePublic() {
  return createPlain(SUPABASE_URL, SUPABASE_ANON, { auth: { persistSession: false } });
}

/** Сервисный клиент: обходит RLS. Только в API-маршрутах сервера. */
export function supabaseService() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error('SUPABASE_SERVICE_ROLE_KEY is not set');
  return createPlain(SUPABASE_URL, key, { auth: { persistSession: false } });
}
