import type { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { notFound } from 'next/navigation';
import '../globals.css';
import { Header } from '@/components/Header';
import { WaFloat, WaLink } from '@/components/WhatsApp';
import { getContacts } from '@/lib/data';
import { waLink } from '@/lib/format';
import { getDict, isLocale, locales, tr, type Locale } from '@/lib/i18n';
import { SITE } from '@/lib/seo';

export const revalidate = 60;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));
export const metadata: Metadata = { metadataBase: new URL(SITE), title: { default: 'TECHLAB', template: '%s — TECHLAB' } };

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const l = params.locale as Locale, d = getDict(l), c = await getContacts();
  const ga = process.env.NEXT_PUBLIC_GA_ID, px = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  return (
    <html lang={l}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700&family=Manrope:wght@400;600;700&display=swap&subset=cyrillic-ext" rel="stylesheet" />
      </head>
      <body className="max-sm:pb-[70px]">
        <Header locale={l} />
        <main>{children}</main>
        <footer className="band bg-navy text-[15px] text-slate-300">
          <div className="wrap grid gap-6 sm:grid-cols-3">
            <div><b className="mb-1.5 block text-white">TECHLAB Digital Solutions</b>{d.footer}</div>
            <div>
              <b className="mb-1.5 block text-white">{d.nav.contacts}</b>{tr(c.address, l)}<br />
              <WaLink href={waLink(c.whatsapp)} className="text-white">{c.whatsapp_display}</WaLink> ·{' '}
              <a className="text-white" href={`https://www.instagram.com/${c.instagram}/`} target="_blank" rel="noopener">@{c.instagram}</a>
            </div>
            <div><b className="mb-1.5 block text-white">{d.docs}</b><Link className="text-white" href={`/${l}/privacy`}>{d.privacy}</Link></div>
          </div>
        </footer>
        <WaFloat href={waLink(c.whatsapp)} />
        <div className="fixed inset-x-0 bottom-0 z-30 flex bg-navy py-2.5 pl-4 pr-[86px] sm:hidden" style={{ paddingBottom: 'max(10px, env(safe-area-inset-bottom))' }}>
          <Link href={`/${l}/contacts#apply`} className="btn flex-1">{d.ctaTrial}</Link>
        </div>
        {ga && (<>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${ga}');`}</Script>
        </>)}
        {px && <Script id="px" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${px}');fbq('track','PageView');`}</Script>}
      </body>
    </html>
  );
}
