import { requireStaff } from '@/lib/admin-auth';
import { supabaseServer } from '@/lib/supabase/server';
import { SettingsForm } from '@/components/admin/SettingsForm';

export default async function Settings() {
  await requireStaff(true);
  const { data } = await supabaseServer().from('settings').select('key,value');
  const get = (k: string) => data?.find((x) => x.key === k)?.value ?? {};
  return (<><h1 className="text-3xl">Контакты и карта</h1><SettingsForm contacts={get('contacts')} map={get('map')} /></>);
}
