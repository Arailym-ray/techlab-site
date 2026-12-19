import 'server-only';

const esc = (s: string) => s.replace(/[&<>]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[m]!));

/** Отправляет сообщение менеджеру. Ошибка Telegram не ломает приём заявки. */
export async function notifyManager(lines: [string, string | number | null | undefined][]) {
  const token = process.env.TELEGRAM_BOT_TOKEN, chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) { console.warn('[telegram] TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID не заданы'); return false; }
  const text = '<b>Новая заявка TECHLAB</b>\n' + lines.filter(([, v]) => v != null && v !== '').map(([k, v]) => `${esc(k)}: ${esc(String(v))}`).join('\n');
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text, parse_mode: 'HTML', disable_web_page_preview: true }),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) console.error('[telegram]', r.status, await r.text());
    return r.ok;
  } catch (e) { console.error('[telegram]', e); return false; }
}
