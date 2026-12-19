'use server';
import { revalidatePath } from 'next/cache';
import { requireStaff } from '@/lib/admin-auth';

/** После изменения контента в панели обновляем публичные страницы сразу, без ожидания кеша. */
export async function refreshSite() {
  await requireStaff();
  revalidatePath('/', 'layout');
}
