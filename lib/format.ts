import { getDict, tr, type Locale } from './i18n';
import type { Course } from './types';

export const money = (v: number | null | undefined) => (v == null ? '—' : `${v.toLocaleString('ru-RU').replace(/\u00a0|,/g, ' ')} ₸`);
export const hhmm = (t: string) => t.slice(0, 5);
export const ageText = (c: Pick<Course, 'age_min' | 'age_max' | 'age_note'>, l: Locale) =>
  `${c.age_min}–${c.age_max}${c.age_note ? '*' : ''} ${getDict(l).years}`;
export const lessonText = (c: Pick<Course, 'lesson_minutes' | 'lesson_note'>, l: Locale) =>
  c.lesson_minutes ? `${c.lesson_minutes} ${getDict(l).min}` : tr(c.lesson_note, l) || getDict(l).tbc;
export const trialText = (c: Pick<Course, 'trial_free' | 'trial_price'>, l: Locale) =>
  c.trial_free ? getDict(l).free : money(c.trial_price ?? 2500);
export const waLink = (phone: string, text?: string) =>
  `https://wa.me/${phone}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
