// Generic, config-driven editing of the list-style content (entries, stats, pillars).
// One set of API routes (app/api/content/[resource]) serves all three.
import { clean } from './validate';

export const SECTIONS = [
  { value: 'experience', label: 'Professional experience' },
  { value: 'academic', label: 'Academic & editorial' },
  { value: 'education', label: 'Education' },
  { value: 'credential', label: 'Credentials & training' },
  { value: 'publication', label: 'Publications' },
  { value: 'media', label: 'Media coverage' },
  { value: 'booklink', label: 'Book quick links' },
  { value: 'affiliation', label: 'Affiliations' },
];
export const sectionLabel = (v) => (SECTIONS.find((s) => s.value === v) || SECTIONS[0]).label;

const normUrl = (v) => {
  const s = clean(v, 600);
  if (!s) return null;
  const w = /^https?:\/\//i.test(s) ? s : `https://${s}`;
  try { new URL(w); return w; } catch { return undefined; }
};

// type: text | url | int | bool | enum
export const RESOURCES = {
  entries: {
    table: 'entries',
    fields: [
      { key: 'section', type: 'enum', options: SECTIONS.map((s) => s.value), required: true },
      { key: 'group_name', type: 'text', max: 150 },
      { key: 'title', type: 'text', max: 400, required: true },
      { key: 'organization', type: 'text', max: 400 },
      { key: 'location', type: 'text', max: 200 },
      { key: 'period', type: 'text', max: 100 },
      { key: 'description', type: 'text', max: 8000 },
      { key: 'link_url', type: 'url' },
      { key: 'sort_order', type: 'int' },
    ],
  },
  stats: {
    table: 'stats',
    fields: [
      { key: 'value', type: 'text', max: 40, required: true },
      { key: 'label', type: 'text', max: 200, required: true },
      { key: 'in_hero', type: 'bool' },
      { key: 'sort_order', type: 'int' },
    ],
  },
  pillars: {
    table: 'pillars',
    fields: [
      { key: 'title', type: 'text', max: 200, required: true },
      { key: 'description', type: 'text', max: 4000 },
      { key: 'sort_order', type: 'int' },
    ],
  },
};

// Returns { data } (column -> value) or { error }
export function cleanResource(name, body) {
  const cfg = RESOURCES[name];
  const data = {};
  for (const f of cfg.fields) {
    const raw = body[f.key];
    if (f.type === 'text') {
      const v = clean(raw, f.max || 500);
      if (f.required && !v) return { error: `Please fill in “${f.key.replace('_', ' ')}”.` };
      data[f.key] = v || null;
    } else if (f.type === 'url') {
      const v = normUrl(raw);
      if (v === undefined) return { error: 'That link is not a valid web address.' };
      data[f.key] = v;
    } else if (f.type === 'int') {
      const n = parseInt(raw, 10);
      data[f.key] = Number.isFinite(n) ? n : 0;
    } else if (f.type === 'bool') {
      data[f.key] = raw === true || raw === 'true' || raw === 'on';
    } else if (f.type === 'enum') {
      if (!f.options.includes(raw)) return { error: 'Choose a valid section.' };
      data[f.key] = raw;
    }
  }
  return { data };
}
