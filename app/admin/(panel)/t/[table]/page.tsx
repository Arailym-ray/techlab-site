import { notFound } from 'next/navigation';
import { requireStaff } from '@/lib/admin-auth';
import { TABLES } from '@/lib/admin-config';
import { supabaseServer } from '@/lib/supabase/server';
import { Crud } from '@/components/admin/Crud';

export default async function TablePage({ params }: { params: { table: string } }) {
  const conf = TABLES[params.table];
  if (!conf) notFound();
  await requireStaff(!conf.managerCanEdit);
  const sb = supabaseServer();
  const refs = Array.from(new Set(conf.fields.filter((f) => f.ref).map((f) => f.ref!)));
  const [{ data }, ...refData] = await Promise.all([
    sb.from(conf.table).select('*').order(conf.order, { ascending: true, nullsFirst: false }),
    ...refs.map((r) => sb.from(r).select('id,name').order('sort')),
  ]);
  const options: Record<string, [string, string][]> = Object.fromEntries(
    refs.map((r, i) => [r, (refData[i].data ?? []).map((x: any): [string, string] => [x.id, x.name?.ru || '—'])]));
  return (<><h1 className="text-3xl">{conf.title}</h1><Crud tableKey={params.table} initial={data ?? []} refOptions={options} /></>);
}
