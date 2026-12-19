import { getDict, type Locale } from '@/lib/i18n';
import { meta } from '@/lib/seo';

export function generateMetadata({ params }: { params: { locale: Locale } }) {
  const d = getDict(params.locale);
  return meta(params.locale, 'privacy', d.privacyTitle, d.privacyText[0]);
}
export default function Privacy({ params: { locale: l } }: { params: { locale: Locale } }) {
  const d = getDict(l);
  return (
    <>
      <section className="pagehead band"><div className="wrap"><h1 className="m-0">{d.privacyTitle}</h1></div></section>
      <section className="band"><div className="wrap max-w-[760px]"><ul className="grid gap-3 pl-5">{d.privacyText.map((p) => <li key={p}>{p}</li>)}</ul></div></section>
    </>
  );
}
