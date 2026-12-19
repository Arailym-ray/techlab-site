import type { I18nList, I18nText } from './i18n';

export type Direction = 'robotics' | 'electronics' | 'programming' | 'research';
export type Coach = { id: string; name: I18nText; bio: I18nText; photo_url: string | null; sort: number; published: boolean };
export type Tariff = { id: string; course_id: string; lessons: number; price: number; sort: number };
export type Module = { id: string; course_id: string; title: I18nText; content: I18nText; sort: number };
export type Course = {
  id: string; slug: string; name: I18nText; summary: I18nText; description: I18nText; skills: I18nList;
  requirements: I18nText; certificate: I18nText; direction: Direction; formats: ('offline' | 'online')[];
  age_min: number; age_max: number; age_note: I18nText; lesson_minutes: number | null; lesson_note: I18nText;
  trial_price: number | null; trial_free: boolean; price_on_request: boolean; photo_url: string | null; color: string | null;
  coach_id: string | null; is_sport: boolean; sort: number; published: boolean;
};
export type CourseFull = Course & { tariffs: Tariff[]; modules: Module[]; coach: Coach | null };
export type Slot = {
  id: string; course_id: string; coach_id: string | null; weekday: number; start_time: string; kind: 'trial' | 'regular';
  trial_free: boolean; capacity: number; taken: number; active: boolean;
};
export type Promotion = { id: string; title: I18nText; body: I18nText; kind: string; starts_on: string | null; ends_on: string | null; published: boolean };
export type Competition = {
  id: string; category: string; title: I18nText; discipline: I18nText; event_date: string | null; place: I18nText;
  age_min: number | null; age_max: number | null; conditions: I18nText; registration: 'tbc' | 'open' | 'closed' | 'finished';
  results: I18nText; photo_url: string | null; confirmed: boolean; published: boolean;
};
export type ResearchProject = { id: string; title: I18nText; summary: I18nText; github_url: string | null; photo_url: string | null; year: number | null; published: boolean };
export type Photo = { id: string; url: string; caption: I18nText; publish_permission: boolean; sort: number };
export type Contacts = { address: I18nText; whatsapp: string; whatsapp_display: string; instagram: string };
export type MapSettings = { lat: number | null; lon: number | null; query: string; confirmed: boolean };
