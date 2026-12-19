import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Robot } from '@/components/Robot';
import { ScheduleBoard } from '@/components/ScheduleBoard';
import { PassLink, TrackView } from '@/components/Track';
import { WaLink } from '@/components/WhatsApp';
import { getContacts, getCourse, getCourses, getSlots } from '@/lib/data';
import { ageText, lessonText, money, trialText, waLink } from '@/lib/format';
import { getDict, tr, trList, type Locale } from '@/lib/i18n';
import { meta } from '@/lib/seo';

export async function generateMetadata({ params }: { params: { locale: Locale; slug: string } }) {
  const c = await getCourse(params.slug);
  if (!c) return {};
  const l = params.locale, d = getDict(l);
  return meta(l, `courses/${c.slug}`, `${tr(c.name, l)} — ${ageText(c, l)}`, tr(c.summary, l) || `${d.dir[c.direction]}, ${ageText(c, l)}`);
}

export default async function CoursePage({ params: { locale: l, slug } }: { params: { locale: Locale; slug: string } }) {
  const c = await getCourse(slug);
  if (!c) notFound();
  const d = getDict(l), [contacts, slots, courses] = await Promise.all([getContacts(), getSlots(), getCourses()]);
  const own = slots.filter((s) => s.course_id === c.id), name = tr(c.name, l);
  const apply = `/${l}/contacts?course=${c.slug}#apply`;
  const facts: [string, string][] = [[d.cAge, ageText(c, l)], [d.cLen, lessonText(c, l)], [d.cFmt, c.formats.map((f) => d.fmt[f]).join(', ')], [d.cTrial, trialText(c, l)]];
  return (
    <>
      <TrackView slug={c.slug} />
      <section className="band text-white" style={{ background: c.is_sport ? '#0b2f63' : c.color || '#071C3B' }}>
        <div className="wrap grid items-center gap-8 md:grid-cols-2">
          <div>
            <p className="mb-2"><Link href={`/${l}/courses`} className="text-white/90">← {d.nav.courses}</Link></p>
            <h1>{name}</h1>
            <p className="max-w-[40em] text-white/90">{tr(c.summary, l)}</p>
            <div className="my-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {facts.map(([k, v]) => <div key={k} className="rounded-xl bg-black/15 p-3.5"><span className="block text-[13px] text-white/80">{k}</span><b className="text-lg">{v}</b></div>)}
            </div>
            <div className="flex flex-wrap gap-3"><Link href={apply} className="btn">{d.ctaTrial}</Link><WaLink href={waLink(contacts.whatsapp, d.waMsg(name))} className="btn-ghost">WhatsApp</WaLink></div>
            {c.age_note && <p className="mt-3 text-[13px] text-white/85">* {tr(c.age_note, l)}</p>}
          </div>
          <div className="relative grid min-h-[260px] place-items-center overflow-hidden rounded-2xl">
            {c.photo_url ? <Image src={c.photo_url} alt={name} fill sizes="(max-width:768px) 100vw, 600px" className="object-cover" priority /> : <Robot color={c.is_sport ? '#14b8c2' : '#ffffff'} size={260} />}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid gap-10 md:grid-cols-2">
          <div>
            {tr(c.description, l) && <p className="mt-0 whitespace-pre-line text-[17px]">{tr(c.description, l)}</p>}
            <h2>{d.skills}</h2>
            <ul className="m-0 grid list-none gap-2.5 p-0">{trList(c.skills, l).map((s) => <li key={s} className="relative pl-7 before:absolute before:left-0 before:top-1.5 before:h-4 before:w-4 before:rounded before:bg-teal">{s}</li>)}</ul>
            {tr(c.requirements, l) && <><h3 className="mt-7">{d.cReq}</h3><p className="whitespace-pre-line">{tr(c.requirements, l)}</p></>}
            <h3 className="mt-7">{d.program}</h3>
            {c.modules.length ? (
              <ol className="m-0 grid list-none gap-2 p-0">
                {c.modules.map((m, i) => <li key={m.id} className="rounded-xl border border-slate-200 bg-white p-3.5"><b>{i + 1}. {tr(m.title, l)}</b>{tr(m.content, l) && <p className="muted mb-0 mt-1 whitespace-pre-line">{tr(m.content, l)}</p>}</li>)}
              </ol>
            ) : <p className="muted">{d.programTbc}</p>}
            {tr(c.certificate, l) && <><h3 className="mt-7">{d.cCert}</h3><p>{tr(c.certificate, l)}</p></>}
            {c.coach && (
              <div className="mt-7 flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4">
                {c.coach.photo_url && <Image src={c.coach.photo_url} alt={tr(c.coach.name, l)} width={72} height={72} className="h-[72px] w-[72px] rounded-full object-cover" />}
                <div><span className="note">{d.cCoach}</span><b className="block">{tr(c.coach.name, l)}</b><span className="muted text-sm">{tr(c.coach.bio, l)}</span></div>
              </div>
            )}
          </div>
          <div>
            <h2>{d.passes}</h2>
            {c.tariffs.length && !c.price_on_request ? (
              <div className="grid gap-2">
                {c.tariffs.map((t) => (
                  <PassLink key={t.id} href={apply} slug={c.slug} lessons={t.lessons} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3.5 no-underline hover:border-teal">
                    <span>{d.lessons(t.lessons)}</span><b className="tabular-nums">{money(t.price)}</b>
                  </PassLink>
                ))}
              </div>
            ) : <p><b>{d.askPrice}</b> — <WaLink href={waLink(contacts.whatsapp, d.waMsg(name))}>WhatsApp</WaLink></p>}
            <h3 className="mt-8">{d.schedule}</h3>
            <ScheduleBoard slots={own} courses={courses} l={l} wa={contacts.whatsapp} fixedCourse={c.id} />
          </div>
        </div>
      </section>
    </>
  );
}
