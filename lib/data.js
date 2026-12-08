import { query } from './db';
import { SETTING_DEFAULTS, SETTING_KEYS, IMAGE_KEYS } from './constants';

// ---------- settings ----------
export async function getSettings() {
  let rows = [];
  try { rows = await query(`SELECT key, value FROM settings`); } catch (e) { console.error(e); }
  const s = { ...SETTING_DEFAULTS };
  for (const r of rows) if (SETTING_KEYS.includes(r.key)) s[r.key] = r.value;
  return s;
}
export async function saveSettings(values) {
  for (const key of SETTING_KEYS) {
    if (typeof values[key] !== 'string') continue;
    await query(
      `INSERT INTO settings (key, value) VALUES ($1,$2) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`,
      [key, values[key]]
    );
  }
}

// ---------- media ----------
export async function mediaIsUsed(id) {
  const [r] = await query(
    `SELECT (EXISTS (SELECT 1 FROM settings WHERE key = ANY($2::text[]) AND value = ($1::int)::text)
          OR EXISTS (SELECT 1 FROM activities WHERE cover_media_id = $1::int)
          OR EXISTS (SELECT 1 FROM gallery_items WHERE media_id = $1::int)) AS used`,
    [id, IMAGE_KEYS]
  );
  return r.used;
}
export async function deleteMediaIfUnused(id) {
  if (!id) return;
  if (!(await mediaIsUsed(Number(id)))) await query(`DELETE FROM media WHERE id=$1`, [Number(id)]);
}

// ---------- list content ----------
export async function listEntries(section = null) {
  return query(
    `SELECT id, section, group_name, title, organization, location, period, description, link_url, sort_order
       FROM entries WHERE ($1::text IS NULL OR section = $1::text) ORDER BY section, sort_order, id`, [section]);
}
export async function listStats() {
  return query(`SELECT id, value, label, in_hero, sort_order FROM stats ORDER BY sort_order, id`);
}
export async function listPillars() {
  return query(`SELECT id, title, description, sort_order FROM pillars ORDER BY sort_order, id`);
}

// ---------- news / updates ----------
const ACT_COLS = `a.id, a.title, a.summary, a.body, to_char(a.event_date,'YYYY-MM-DD') AS event_date,
                  to_char(a.event_date,'DD Mon YYYY') AS date_label, a.cover_media_id, a.published`;
export async function listActivities({ includeUnpublished = false, limit = 100 } = {}) {
  return query(
    `SELECT ${ACT_COLS} FROM activities a ${includeUnpublished ? '' : 'WHERE a.published = TRUE'}
      ORDER BY a.event_date DESC, a.id DESC LIMIT $1`, [limit]);
}
export async function getActivity(id) {
  if (!Number.isInteger(id)) return null;
  const rows = await query(`SELECT ${ACT_COLS} FROM activities a WHERE a.id=$1`, [id]);
  return rows[0] || null;
}

// ---------- gallery ----------
export async function listGallery(limit = 500) {
  return query(`SELECT id, media_id, caption, sort_order FROM gallery_items ORDER BY sort_order, id LIMIT $1`, [limit]);
}

// ---------- messages ----------
export async function listMessages() {
  return query(`SELECT id, name, email, phone, subject, body, is_read,
                       to_char(created_at,'DD Mon YYYY, HH24:MI') AS received
                  FROM messages ORDER BY created_at DESC LIMIT 200`);
}
export async function unreadCount() {
  const [r] = await query(`SELECT COUNT(*)::int AS n FROM messages WHERE is_read = FALSE`);
  return r.n;
}
export async function adminCounts() {
  const [r] = await query(
    `SELECT (SELECT COUNT(*)::int FROM entries) AS entries,
            (SELECT COUNT(*)::int FROM stats) AS stats,
            (SELECT COUNT(*)::int FROM activities) AS updates,
            (SELECT COUNT(*)::int FROM gallery_items) AS gallery,
            (SELECT COUNT(*)::int FROM messages WHERE is_read=FALSE) AS unread`);
  return r;
}
