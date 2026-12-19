'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { getDict, locales, type Locale } from '@/lib/i18n';
import { Logo } from './Robot';

const NAV = ['', 'courses', 'schedule', 'brickstudio', 'competitions', 'research', 'about', 'contacts'] as const;
const KEY = { '': 'home', courses: 'courses', schedule: 'schedule', competitions: 'competitions', research: 'research', about: 'about', contacts: 'contacts', brickstudio: 'brickstudio' } as const;

export function Header({ locale }: { locale: Locale }) {
  const d = getDict(locale), path = usePathname() || `/${locale}`, [open, setOpen] = useState(false);
  const rest = path.split('/').slice(2).join('/');
  const section = rest.split('/')[0];
  return (
    <header className="sticky top-0 z-30 bg-navy text-white">
      <div className="flex min-h-[68px] items-center gap-3 px-4 sm:px-[5vw]">
        <Link href={`/${locale}`} className="flex items-center gap-2.5 no-underline" aria-label="TECHLAB">
          <Logo /><span className="font-head text-lg font-bold tracking-wide">TECHLAB<span className="hidden font-body text-[11px] font-semibold opacity-75 sm:block">Digital Solutions</span></span>
        </Link>
        <nav className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-[68px] flex-col bg-navy px-4 pb-5 pt-2 min-[1360px]:static min-[1360px]:ml-auto min-[1360px]:flex min-[1360px]:flex-row min-[1360px]:p-0`}>
          {NAV.map((n) => (
            <Link key={n} href={`/${locale}${n ? '/' + n : ''}`} onClick={() => setOpen(false)}
              aria-current={section === n ? 'page' : undefined}
              className="rounded-lg px-3 py-2.5 text-[15px] font-semibold no-underline opacity-85 aria-[current=page]:bg-white/10 aria-[current=page]:opacity-100 aria-[current=page]:shadow-[inset_0_-3px_0_#009DA8]">
              {d.nav[KEY[n]]}
            </Link>
          ))}
        </nav>
        <button className="ml-auto grid min-h-[44px] min-w-[44px] place-items-center rounded-lg bg-white/10 min-[1360px]:hidden" aria-label={d.menu} aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>
        <div className="flex overflow-hidden rounded-lg ring-1 ring-inset ring-white/25" role="group" aria-label={d.language}>
          {locales.map((l) => (
            <Link key={l} href={`/${l}${rest ? '/' + rest : ''}`} hrefLang={l} aria-current={l === locale ? 'true' : undefined}
              className="grid min-h-[40px] min-w-[42px] place-items-center text-[13px] font-bold no-underline aria-[current=true]:bg-teal">
              {l === 'kk' ? 'KZ' : l.toUpperCase()}
            </Link>
          ))}
        </div>
        <Link href={`/${locale}/contacts#apply`} className="btn hidden min-h-[42px] text-[15px] md:inline-flex">{d.trialShort}</Link>
      </div>
    </header>
  );
}
