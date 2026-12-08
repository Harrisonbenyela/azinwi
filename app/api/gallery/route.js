import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { clean } from '@/lib/validate';

export async function POST(req) {
  if (!(await getSession())) return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  if (!/^\d+$/.test(String(b.mediaId || ''))) return NextResponse.json({ error: 'Invalid image.' }, { status: 400 });
  const [{ next }] = await query(`SELECT COALESCE(MAX(sort_order),0)+1 AS next FROM gallery_items`);
  const [row] = await query(`INSERT INTO gallery_items (media_id,caption,sort_order) VALUES ($1,$2,$3) RETURNING id`,
    [Number(b.mediaId), clean(b.caption, 300) || null, next]);
  return NextResponse.json({ ok: true, id: row.id });
}
