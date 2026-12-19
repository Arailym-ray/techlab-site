import 'server-only';
import { supabasePublic } from './supabase/server';
import { hasSupabase } from './supabase/env';
import type { Coach, Competition, Contacts, Course, CourseFull, MapSettings, Module, Photo, Promotion, ResearchProject, Slot, Tariff } from './types';

const DEFAULT_CONTACTS: Contacts = {
  address: { ru: 'г. Астана, ул. Алихан Бокейхана, 17/1, ВП-7, возле 2-го подъезда', kk: 'Астана қ., Әлихан Бөкейхан к-сі, 17/1, ТҮ-7, 2-кіреберіс жанында', en: 'Astana, 17/1 Alikhan Bokeikhan St., unit 7, by entrance 2' },
  whatsapp: '77779856129', whatsapp_display: '+7 777 985 61 29', instagram: 'techlab_astana',
};
const DEFAULT_MAP: MapSettings = { lat: null, lon: null, query: 'Астана, улица Алихан Бокейхана, 17/1', confirmed: false };

async function rows<T>(table: string, build?: (q: any) => any): Promise<T[]> {
  if (!hasSupabase) return [];
  let q: any = supabasePublic().from(table).select('*');
  if (build) q = build(q);
  const { data, error } = await q;
  if (error) { console.error(`[data] ${table}:`, error.message); return []; }
  return (data ?? []) as T[];
}

export const getCourses = () => rows<Course>('courses', (q) => q.eq('published', true).order('sort'));
export const getTariffs = () => rows<Tariff>('tariffs', (q) => q.order('sort'));
export const getCoaches = () => rows<Coach>('coaches', (q) => q.eq('published', true).order('sort'));
export const getSlots = () => rows<Slot>('slots', (q) => q.eq('active', true).order('weekday').order('start_time'));
export const getCompetitions = () => rows<Competition>('competitions', (q) => q.eq('published', true).order('event_date', { ascending: true, nullsFirst: false }));
export const getResearch = () => rows<ResearchProject>('research_projects', (q) => q.eq('published', true).order('year', { ascending: false }));
export const getGallery = () => rows<Photo>('gallery', (q) => q.eq('publish_permission', true).order('sort'));

/** Акции без дат (сертификаты, рассрочка) и действующие по датам; истёкшие скрываются автоматически. */
export async function getPromotions() {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Almaty' });
  return rows<Promotion>('promotions', (q) =>
    q.eq('published', true).or(`and(starts_on.is.null,ends_on.is.null),and(starts_on.lte.${today},ends_on.gte.${today})`));
}

export async function getCourse(slug: string): Promise<CourseFull | null> {
  if (!hasSupabase) return null;
  const sb = supabasePublic();
  const { data: c } = await sb.from('courses').select('*').eq('slug', slug).eq('published', true).maybeSingle();
  if (!c) return null;
  const [t, m, coach] = await Promise.all([
    sb.from('tariffs').select('*').eq('course_id', c.id).order('sort'),
    sb.from('course_modules').select('*').eq('course_id', c.id).order('sort'),
    c.coach_id ? sb.from('coaches').select('*').eq('id', c.coach_id).eq('published', true).maybeSingle() : Promise.resolve({ data: null }),
  ]);
  return { ...(c as Course), tariffs: (t.data ?? []) as Tariff[], modules: (m.data ?? []) as Module[], coach: (coach.data ?? null) as Coach | null };
}

async function setting<T>(key: string, fallback: T): Promise<T> {
  if (!hasSupabase) return fallback;
  const { data } = await supabasePublic().from('settings').select('value').eq('key', key).maybeSingle();
  return { ...fallback, ...((data?.value as T) ?? {}) };
}
export const getContacts = () => setting<Contacts>('contacts', DEFAULT_CONTACTS);
export const getMap = () => setting<MapSettings>('map', DEFAULT_MAP);
