export const clean = (v, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export const isDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));

export function cleanActivity(b) {
  const title = clean(b.title, 200);
  if (title.length < 3) return { error: 'Please enter a title.' };
  const eventDate = clean(b.event_date, 10);
  if (eventDate && !isDate(eventDate)) return { error: 'Please enter a valid date.' };
  const cover = /^\d+$/.test(String(b.cover_media_id || '')) ? Number(b.cover_media_id) : null;
  return { data: { title, summary: clean(b.summary, 600), body: clean(b.body, 20000),
    event_date: eventDate || null, cover_media_id: cover, published: b.published !== false } };
}
