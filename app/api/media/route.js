import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { clean } from '@/lib/validate';

const ALLOWED = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_BYTES = 3 * 1024 * 1024;

// Admin uploads an image as { filename, mime, data: <base64> } and gets back its id.
// (The browser shrinks photos before sending, so they stay small.)
export async function POST(req) {
  if (!(await getSession())) return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  const mime = clean(b.mime, 40);
  const data = typeof b.data === 'string' ? b.data : '';
  if (!ALLOWED.includes(mime)) return NextResponse.json({ error: 'Please upload a JPG, PNG or WebP image.' }, { status: 400 });
  if (!data || data.length * 0.75 > MAX_BYTES) return NextResponse.json({ error: 'That image is too large. Please choose a smaller one.' }, { status: 400 });
  const [row] = await query(`INSERT INTO media (filename, mime, data) VALUES ($1,$2,decode($3,'base64')) RETURNING id`,
    [clean(b.filename, 200) || null, mime, data]);
  return NextResponse.json({ ok: true, id: row.id });
}
