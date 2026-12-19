import Image from 'next/image';
import type { Dict } from '@/lib/i18n';

const RANK_COLORS = ['#8a94a3', '#c8743c', '#a9b9cc', '#f2b705', '#35b6d9', '#22a86a', '#d9364b', '#8b5cf6'];
const POINT_COLORS = ['#0075D4', '#c8743c', '#009DA8', '#d9364b'];

/** Лестница из 8 рангов. */
export function RankLadder({ d }: { d: Dict }) {
  return (
    <ol className="m-0 grid list-none grid-cols-4 gap-2 p-0 sm:grid-cols-8">
      {d.bs.ranks.map((r, i) => (
        <li key={r} className="flex flex-col items-center gap-1.5 rounded-xl bg-white p-3 text-center text-sm font-bold">
          <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><polygon points="17,2 31,10 31,24 17,32 3,24 3,10" fill={RANK_COLORS[i]} /><polygon points="17,2 31,10 17,17 3,10" fill="#ffffff55" /></svg>
          <span className="text-[12px] text-slate-500">{i + 1}</span>{r}
        </li>
      ))}
    </ol>
  );
}

/** Четыре шкалы очков. */
export function PointCards({ d }: { d: Dict }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {d.bs.points.map(([t, s], i) => (
        <div key={t} className="rounded-2xl bg-white p-5" style={{ boxShadow: `inset 0 4px 0 ${POINT_COLORS[i]}` }}>
          <b className="mb-1.5 block font-head text-xl" style={{ color: POINT_COLORS[i] }}>{t}</b>{s}
        </div>
      ))}
    </div>
  );
}

export function Shot({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) {
  return (
    <figure className="m-0">
      <Image src={`/brickstudio/${src}.webp`} alt={alt} width={1262} height={655} priority={priority} sizes="(max-width:768px) 100vw, 620px"
        className="h-auto w-full rounded-2xl border border-slate-200 bg-white shadow-sm" />
      <figcaption className="note mt-1.5">{alt}</figcaption>
    </figure>
  );
}
