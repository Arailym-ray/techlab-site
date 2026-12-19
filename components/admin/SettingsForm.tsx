'use client';
import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/browser';
import { refreshSite } from '@/app/admin/actions';

export function SettingsForm({ contacts, map }: { contacts: any; map: any }) {
  const [c, setC] = useState({ address: {}, whatsapp: '', whatsapp_display: '', instagram: '', ...contacts });
  const [m, setM] = useState({ lat: null, lon: null, query: '', confirmed: false, ...map });
  const [msg, setMsg] = useState('');
  async function save() {
    if (!/^7\d{10}$/.test(c.whatsapp)) { setMsg('WhatsApp: 11 цифр, начиная с 7, без «+»'); return; }
    const { error } = await supabaseBrowser().from('settings').upsert([{ key: 'contacts', value: c }, { key: 'map', value: m }]);
    if (error) { setMsg('Ошибка: ' + error.message); return; }
    setMsg('Сохранено'); refreshSite();
  }
  return (
    <div className="grid max-w-2xl gap-4 rounded-2xl border border-slate-200 bg-white p-5">
      <fieldset className="grid gap-2 rounded-xl border border-slate-200 p-3"><legend className="px-1 text-sm font-bold">Адрес</legend>
        {(['ru', 'kk', 'en'] as const).map((l) => <label key={l} className="grid grid-cols-[34px_1fr] items-center gap-2 text-xs font-bold text-slate-500">{l === 'kk' ? 'KZ' : l.toUpperCase()}<input id={`addr-${l}`} className="input" value={c.address?.[l] || ''} onChange={(e) => setC({ ...c, address: { ...c.address, [l]: e.target.value } })} /></label>)}
      </fieldset>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="field">WhatsApp (цифры)<input id="wa" className="input" value={c.whatsapp} onChange={(e) => setC({ ...c, whatsapp: e.target.value.replace(/\D/g, '') })} /></label>
        <label className="field">Как показывать<input id="wa-d" className="input" value={c.whatsapp_display} onChange={(e) => setC({ ...c, whatsapp_display: e.target.value })} /></label>
        <label className="field">Instagram<input id="ig" className="input" value={c.instagram} onChange={(e) => setC({ ...c, instagram: e.target.value.replace(/^@/, '') })} /></label>
      </div>
      <h2 className="m-0 text-xl">Карта</h2>
      <p className="note m-0">Координаты входа: откройте точку в Яндекс Картах или 2GIS, скопируйте широту и долготу. Пока координат нет, карта ищет по адресу.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="field">Широта<input id="lat" className="input" inputMode="decimal" value={m.lat ?? ''} onChange={(e) => setM({ ...m, lat: e.target.value ? parseFloat(e.target.value) : null })} placeholder="51.1…" /></label>
        <label className="field">Долгота<input id="lon" className="input" inputMode="decimal" value={m.lon ?? ''} onChange={(e) => setM({ ...m, lon: e.target.value ? parseFloat(e.target.value) : null })} placeholder="71.4…" /></label>
      </div>
      <label className="field">Адрес для поиска на карте<input id="q" className="input" value={m.query} onChange={(e) => setM({ ...m, query: e.target.value })} /></label>
      <label className="flex items-center gap-2.5 text-sm font-bold"><input type="checkbox" className="h-5 w-5" checked={m.confirmed} onChange={(e) => setM({ ...m, confirmed: e.target.checked })} />Положение входа подтверждено (скрыть пометку на сайте)</label>
      <div className="flex items-center gap-3"><button className="btn" onClick={save}>Сохранить</button>{msg && <span className="text-sm font-semibold">{msg}</span>}</div>
    </div>
  );
}
