'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabaseBrowser } from '@/lib/supabase/browser';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState(''), [password, setPassword] = useState(''), [err, setErr] = useState(''), [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr('');
    const { error } = await supabaseBrowser().auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) { setErr('Неверный e-mail или пароль'); return; }
    router.replace('/admin'); router.refresh();
  }
  return (
    <main className="grid min-h-screen place-items-center bg-navy p-4">
      <form onSubmit={submit} className="grid w-full max-w-sm gap-3.5 rounded-2xl bg-white p-6">
        <h1 className="m-0 text-2xl">Вход для сотрудников</h1>
        <label className="field">E-mail<input id="email" className="input" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
        <label className="field">Пароль<input id="password" className="input" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
        {err && <p className="m-0 text-sm font-semibold text-red-600">{err}</p>}
        <button className="btn" disabled={busy}>{busy ? 'Входим…' : 'Войти'}</button>
      </form>
    </main>
  );
}
