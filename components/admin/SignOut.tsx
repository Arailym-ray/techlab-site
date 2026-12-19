'use client';
import { useRouter } from 'next/navigation';
import { supabaseBrowser } from '@/lib/supabase/browser';
export function SignOut() {
  const r = useRouter();
  return <button className="mt-2 underline" onClick={async () => { await supabaseBrowser().auth.signOut(); r.replace('/admin/login'); r.refresh(); }}>Выйти</button>;
}
