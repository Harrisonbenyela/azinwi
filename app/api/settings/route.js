import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { getSettings, saveSettings, deleteMediaIfUnused } from '@/lib/data';
import { SETTING_FIELDS, IMAGE_KEYS } from '@/lib/constants';
import { clean } from '@/lib/validate';

export async function PUT(req) {
  if (!(await getSession())) return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  const incoming = b.values || {};
  const values = {};
  for (const f of SETTING_FIELDS) {
    if (typeof incoming[f.key] !== 'string') continue;
    let v = clean(incoming[f.key], f.type === 'textarea' ? 12000 : 800);
    if (f.type === 'image' && v && !/^\d+$/.test(v)) v = '';
    values[f.key] = v;
  }
  const before = await getSettings();
  await saveSettings(values);
  for (const k of IMAGE_KEYS) {
    if (k in values && before[k] && before[k] !== values[k]) await deleteMediaIfUnused(before[k]);
  }
  return NextResponse.json({ ok: true });
}
