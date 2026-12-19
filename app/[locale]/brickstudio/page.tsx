import { PointCards, RankLadder, Shot } from '@/components/BrickStudio';
import { getDict, type Locale } from '@/lib/i18n';
import { meta } from '@/lib/seo';

export function generateMetadata({ params }: { params: { locale: Locale } }) {
  const d = getDict(params.locale);
  return meta(params.locale, 'brickstudio', d.bs.title, d.bs.lead);
}

const List = ({ items }: { items: string[] }) => (
  <ul className="m-0 grid list-none gap-2.5 p-0">{items.map((s) => <li key={s} className="relative pl-7 before:absolute before:left-0 before:top-1.5 before:h-4 before:w-4 before:rounded before:bg-teal">{s}</li>)}</ul>
);

export default function BrickStudio({ params: { locale: l } }: { params: { locale: Locale } }) {
  const d = getDict(l), b = d.bs, url = process.env.NEXT_PUBLIC_BRICKSTUDIO_URL;
  return (
    <>
      <section className="band bg-navy text-white">
        <div className="wrap grid items-center gap-8 md:grid-cols-[1fr_1.15fr]">
          <div>
            <h1>{b.title}</h1>
            <p className="max-w-[36em] text-lg text-slate-300">{b.lead}</p>
            {url?.startsWith('https://') && <a className="btn mt-3" href={url} target="_blank" rel="noopener">{b.open}</a>}
          </div>
          <Shot src="ide" alt={b.shots.ide} priority />
        </div>
      </section>

      <section className="band bg-[#eef2f6]">
        <div className="wrap grid gap-8">
          <div><h2>{b.ranksTitle}</h2><p className="mt-0 max-w-[48em]">{b.ranksText}</p><RankLadder d={d} /></div>
          <div><h2>{b.pointsTitle}</h2><PointCards d={d} /></div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>{b.rolesTitle}</h2>
          <div className="grid gap-10">
            <div className="grid items-center gap-6 md:grid-cols-2"><div><h3 className="text-2xl">{b.student}</h3><List items={b.studentList} /></div><Shot src="quiz" alt={b.shots.quiz} /></div>
            <div className="grid items-center gap-6 md:grid-cols-2"><Shot src="instructions" alt={b.shots.instructions} /><Shot src="projects" alt={b.shots.projects} /></div>
            <div className="grid items-center gap-6 md:grid-cols-2"><Shot src="teacher-instructions" alt={b.shots.teacher} /><div><h3 className="text-2xl">{b.teacher}</h3><List items={b.teacherList} /></div></div>
            <div className="grid items-center gap-6 md:grid-cols-2"><div><h3 className="text-2xl">{b.parent}</h3><List items={b.parentList} /></div><Shot src="season" alt={b.shots.season} /></div>
          </div>
        </div>
      </section>

      <section className="band bg-teal text-white">
        <div className="wrap grid items-center gap-8 md:grid-cols-2">
          <div><h2>{b.ideTitle}</h2><ul className="m-0 grid gap-3 pl-5 text-[17px]">{b.ideList.map((s) => <li key={s}>{s}</li>)}</ul></div>
          <svg viewBox="0 0 360 220" className="w-full max-w-md justify-self-center" role="img" aria-label={b.ideList[2]}>
            <rect x="20" y="40" width="200" height="140" rx="18" fill="#071C3B" /><rect x="34" y="54" width="172" height="112" rx="10" fill="#0b2f63" />
            <path d="M40 150 L95 100 L130 130 L160 105 L200 150 Z" fill="#14b8c2" opacity=".7" /><circle cx="170" cy="78" r="12" fill="#FFC400" />
            <g transform="translate(240 40)"><rect width="100" height="140" rx="16" fill="#fff" />
            <circle cx="30" cy="45" r="14" fill="#5b4bdb" /><circle cx="30" cy="85" r="14" fill="#5b4bdb" /><circle cx="70" cy="65" r="14" fill="#5b4bdb" /><circle cx="70" cy="110" r="12" fill="#c0392b" /></g>
            <text x="120" y="205" textAnchor="middle" fill="#fff" fontSize="14" fontFamily="Manrope, sans-serif">FPV</text>
          </svg>
        </div>
      </section>
    </>
  );
}
