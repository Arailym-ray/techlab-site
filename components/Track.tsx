'use client';
import { useEffect } from 'react';
import { track } from '@/lib/analytics';
export function TrackView({ slug }: { slug: string }) { useEffect(() => { track('view_course', { course: slug }); }, [slug]); return null; }
export function PassLink({ href, slug, lessons, children, className }: { href: string; slug: string; lessons: number; children: React.ReactNode; className?: string }) {
  return <a href={href} className={className} onClick={() => track('select_pass', { course: slug, lessons })}>{children}</a>;
}
