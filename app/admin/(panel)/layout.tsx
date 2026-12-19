import Link from 'next/link';
import { requireStaff } from '@/lib/admin-auth';
import { TABLES } from '@/lib/admin-config';
import { SignOut } from '@/components/admin/SignOut';

export const dynamic = 'force-dynamic';

export default async function Panel({ children }: { children: React.ReactNode }) {
  const me = await requireStaff();
  const admin = me.role === 'admin';
  const links: [string, string][] = [['/admin', 'Заявки'], ['/admin/stats', 'Статистика'], ['/admin/t/slots', 'Расписание'],
    ...(admin ? (Object.keys(TABLES).filter((k) => k !== 'slots').map((k) => [`/admin/t/${k}`, TABLES[k].title]) as [string, string][]) : []),
    ...(admin ? [['/admin/settings', 'Контакты и карта'] as [string, string]] : [])];
  return (
    <div className="lg:grid lg:min-h-screen lg:grid-cols-[230px_1fr]">
      <aside className="bg-navy p-4 text-white">
        <Link href="/admin" className="mb-4 block font-head text-lg no-underline">TECHLAB · панель</Link>
        <nav className="flex flex-wrap gap-1 lg:flex-col">{links.map(([h, t]) => <Link key={h} href={h} className="rounded-lg px-3 py-2 text-[15px] font-semibold no-underline hover:bg-white/10">{t}</Link>)}</nav>
        <div className="mt-5 border-t border-white/15 pt-4 text-sm text-slate-300">{me.email}<br />{admin ? 'Администратор' : 'Менеджер'}<br /><SignOut /></div>
        <Link href="/ru" className="mt-3 block text-sm text-slate-300">Открыть сайт →</Link>
      </aside>
      <main className="min-w-0 p-4 md:p-8">{children}</main>
    </div>
  );
}
