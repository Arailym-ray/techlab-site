import { ApplicationForm } from '@/components/ApplicationForm';
import { MapEmbed, routeLinks } from '@/components/MapEmbed';
import { WaLink } from '@/components/WhatsApp';
import { getContacts, getCourses, getMap, getSlots } from '@/lib/data';
import { waLink } from '@/lib/format';
import { getDict, tr, type Locale } from '@/lib/i18n';
import { meta } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export function generateMetadata({ params }: { params: { locale: Locale } }) {
  const d = getDict(params.locale);
  return meta(params.locale, 'contacts', d.contactsTitle, `${d.formTitle}. WhatsApp +7 777 985 61 29.`);
}

export default async function Contacts({ params: { locale: l }, searchParams }: { params: { locale: Locale }; searchParams: { course?: string; slot?: string } }) {
  const d = getDict(l), [c, m, courses, slots] = await Promise.all([getContacts(), getMap(), getCourses(), getSlots()]);
  const r = routeLinks(m);
  return (
    <>
      <section className="pagehead band"><div className="wrap"><h1 className="m-0">{d.contactsTitle}</h1></div></section>
      <section className="band">
        <div className="wrap grid gap-10 md:grid-cols-2">
          <div>
            <p className="m-0 font-head text-[clamp(20px,2.4vw,26px)] font-bold leading-snug">{tr(c.address, l)}</p>
            <div className="my-5 flex flex-wrap gap-2.5">
              <a className="btn-teal" href={r.google} target="_blank" rel="noopener">{d.route}</a>
              <a className="btn-ghost" href={r.gis} target="_blank" rel="noopener">{d.route2gis}</a>
            </div>
            <MapEmbed m={m} title={tr(c.address, l)} />
            {!m.confirmed && <p className="note">{d.mapNote}</p>}
            <p className="mt-5"><b>WhatsApp:</b> <WaLink href={waLink(c.whatsapp)}>{c.whatsapp_display}</WaLink><br />
              <b>Instagram:</b> <a href={`https://www.instagram.com/${c.instagram}/`} target="_blank" rel="noopener">@{c.instagram}</a></p>
          </div>
          <ApplicationForm courses={courses} slots={slots} l={l} wa={c.whatsapp} initialCourse={searchParams.course} initialSlot={searchParams.slot} />
        </div>
      </section>
    </>
  );
}
