import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { cleanActivity } from '@/lib/validate';

export async function POST(req) {
  if (!(await getSession())) return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });
  const { data, error } = cleanActivity(await req.json().catch(() => ({})));
  if (error) return NextResponse.json({ error }, { status: 400 });
  const [row] = await query(
    `INSERT INTO activities (title,summary,body,event_date,cover_media_id,published)
     VALUES ($1,$2,$3,COALESCE($4::date, CURRENT_DATE),$5,$6) RETURNING id`,
    [data.title, data.summary || null, data.body || null, data.event_date, data.cover_media_id, data.published]);
  return NextResponse.json({ ok: true, id: row.id });
}
