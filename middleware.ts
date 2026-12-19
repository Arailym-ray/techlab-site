import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { defaultLocale, isLocale } from '@/lib/i18n';

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith('/admin')) {
    // Обновляем сессию сотрудника; доступ проверяется в app/admin/(panel)/layout.tsx
    const res = NextResponse.next({ request: req });
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return res;
    const sb = createServerClient(url, key, {
      cookies: {
        getAll: () => req.cookies.getAll(),
        setAll: (list) => list.forEach(({ name, value, options }) => res.cookies.set(name, value, options)),
      },
    });
    await sb.auth.getUser();
    return res;
  }

  const first = pathname.split('/')[1];
  if (!isLocale(first)) {
    const al = req.headers.get('accept-language') || '';
    const l = /^kk|,\s*kk/.test(al) ? 'kk' : /^en/.test(al) ? 'en' : defaultLocale;
    const url = req.nextUrl.clone();
    url.pathname = `/${l}${pathname === '/' ? '' : pathname}`;
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = { matcher: ['/((?!api|_next|favicon.ico|icon.svg|robots.txt|sitemap.xml|.*\\..*).*)'] };
