import { z } from 'zod';

export const normalizePhone = (s: string) => {
  let d = s.replace(/\D/g, '');
  if (d.length === 11 && d.startsWith('8')) d = '7' + d.slice(1);
  if (d.length === 10 && d.startsWith('7')) d = '7' + d;
  return d;
};

export const applicationSchema = z.object({
  parent_name: z.string().trim().min(2).max(80),
  phone: z.string().transform(normalizePhone).refine((d) => /^7\d{10}$/.test(d), 'phone'),
  child_age: z.coerce.number().int().min(5).max(17),
  course_id: z.string().uuid(),
  slot_id: z.string().uuid().optional().or(z.literal('')).transform((v) => v || undefined),
  comment: z.string().trim().max(1000).optional().or(z.literal('')),
  consent: z.literal(true),
  locale: z.enum(['ru', 'kk', 'en']).default('ru'),
  source: z.string().max(120).optional(),
  website: z.string().max(0).optional().or(z.literal('')), // honeypot: должно быть пустым
  started_at: z.coerce.number().optional(),               // время открытия формы (мс)
});
export type ApplicationInput = z.infer<typeof applicationSchema>;
