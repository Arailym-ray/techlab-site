import type { MapSettings } from '@/lib/types';

/** Интерактивная карта Яндекса. Если в настройках заданы координаты входа — ставим метку точно, иначе ищем по адресу. */
export function MapEmbed({ m, title }: { m: MapSettings; title: string }) {
  const src = m.lat && m.lon
    ? `https://yandex.kz/map-widget/v1/?ll=${m.lon}%2C${m.lat}&pt=${m.lon}%2C${m.lat}%2Cpm2rdm&z=17`
    : `https://yandex.kz/map-widget/v1/?text=${encodeURIComponent(m.query)}&z=17`;
  return (
    <iframe src={src} title={title} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade"
      className="h-[360px] w-full rounded-2xl border-0 bg-slate-200 md:h-[420px]" />
  );
}

export const routeLinks = (m: MapSettings) => {
  const dest = m.lat && m.lon ? `${m.lat},${m.lon}` : m.query;
  return {
    google: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}`,
    gis: m.lat && m.lon ? `https://2gis.kz/astana/geo/${m.lon}%2C${m.lat}` : `https://2gis.kz/astana/search/${encodeURIComponent(m.query.replace(/^Астана,\s*/, ''))}`,
    yandex: m.lat && m.lon ? `https://yandex.kz/maps/?rtext=~${m.lat}%2C${m.lon}&rtt=auto` : `https://yandex.kz/maps/?text=${encodeURIComponent(m.query)}`,
  };
};
