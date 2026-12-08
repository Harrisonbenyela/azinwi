// Creates tables, the first admin account and the starting content (CV, publications, photos).
//   npm run db:setup
// Starting content is only added to sections that are still empty, so re-running never duplicates it.
import pg from 'pg';
import bcrypt from 'bcryptjs';
import { readFileSync, existsSync } from 'node:fs';
import { ENTRIES, STATS, PILLARS, SETTING_IMAGES, GALLERY } from './seed-data.mjs';

const { DATABASE_URL, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME } = process.env;
if (!DATABASE_URL) { console.error('DATABASE_URL is missing. Add it to .env.local'); process.exit(1); }

const client = new pg.Client({ connectionString: DATABASE_URL, ssl: { rejectUnauthorized: false } });
await client.connect();

await client.query(readFileSync(new URL('../db/schema.sql', import.meta.url), 'utf8'));
console.log('Tables ready.');

if (ADMIN_EMAIL && ADMIN_PASSWORD) {
  const hash = await bcrypt.hash(ADMIN_PASSWORD, 10);
  await client.query(
    `INSERT INTO admins (name, email, password_hash) VALUES ($1,$2,$3)
     ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash`,
    [ADMIN_NAME || 'Site Admin', ADMIN_EMAIL.toLowerCase(), hash]
  );
  console.log('Admin account ready:', ADMIN_EMAIL.toLowerCase());
} else {
  console.log('ADMIN_EMAIL / ADMIN_PASSWORD not set - no admin created.');
}

const count = async (table) => (await client.query(`SELECT COUNT(*)::int AS n FROM ${table}`)).rows[0].n;

// ---------- CV entries ----------
if ((await count('entries')) === 0) {
  const order = {};
  for (const e of ENTRIES) {
    order[e.section] = (order[e.section] || 0) + 1;
    await client.query(
      `INSERT INTO entries (section,group_name,title,organization,location,period,description,link_url,sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
      [e.section, e.group || null, e.title, e.organization || null, e.location || null, e.period || null,
       e.description || null, e.link || null, order[e.section]]);
  }
  console.log(`CV entries added (${ENTRIES.length}).`);
} else console.log('CV entries already exist - skipped.');

// ---------- impact figures ----------
if ((await count('stats')) === 0) {
  let i = 0;
  for (const [value, label, hero] of STATS) {
    await client.query(`INSERT INTO stats (value,label,in_hero,sort_order) VALUES ($1,$2,$3,$4)`, [value, label, hero, ++i]);
  }
  console.log('Impact figures added.');
} else console.log('Impact figures already exist - skipped.');

// ---------- pillars ----------
if ((await count('pillars')) === 0) {
  let i = 0;
  for (const [title, description] of PILLARS) {
    await client.query(`INSERT INTO pillars (title,description,sort_order) VALUES ($1,$2,$3)`, [title, description, ++i]);
  }
  console.log('Expertise pillars added.');
} else console.log('Pillars already exist - skipped.');

// ---------- photos ----------
async function addMedia(file) {
  const path = new URL(`../seed-assets/${file}`, import.meta.url);
  if (!existsSync(path)) return null;
  const { rows: [m] } = await client.query(
    `INSERT INTO media (filename, mime, data) VALUES ($1,'image/jpeg',$2) RETURNING id`, [file, readFileSync(path)]);
  return m.id;
}
for (const [key, file] of Object.entries(SETTING_IMAGES)) {
  const { rows } = await client.query(`SELECT value FROM settings WHERE key=$1`, [key]);
  if (rows[0] && rows[0].value) { console.log(`Photo "${key}" already set - skipped.`); continue; }
  const id = await addMedia(file);
  if (!id) continue;
  await client.query(
    `INSERT INTO settings (key,value) VALUES ($1,$2) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`, [key, String(id)]);
  console.log(`Photo "${key}" added.`);
}
if ((await count('gallery_items')) === 0) {
  let order = 1;
  for (const [file, caption] of GALLERY) {
    const id = await addMedia(file);
    if (id) await client.query(`INSERT INTO gallery_items (media_id,caption,sort_order) VALUES ($1,$2,$3)`, [id, caption, order++]);
  }
  console.log('Gallery photos added.');
} else console.log('Gallery already has photos - skipped.');

await client.end();
console.log('Done.');
