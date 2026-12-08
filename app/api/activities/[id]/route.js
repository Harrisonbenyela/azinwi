import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { deleteMediaIfUnused } from '@/lib/data';
import { cleanActivity } from '@/lib/validate';

export async function PATCH(req, { params }) {
  if (!(await getSession())) return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });
  const id = Number(params.id);
  const { data, error } = cleanActivity(await req.json().catch(() => ({})));
  if (error) return NextResponse.json({ error }, { status: 400 });
  const [old] = await query(`SELECT cover_media_id FROM activities WHERE id=$1`, [id]);
  if (!old) return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  await query(
    `UPDATE activities SET title=$1,summary=$2,body=$3,event_date=COALESCE($4::date, event_date),
            cover_media_id=$5,published=$6,updated_at=now() WHERE id=$7`,
    [data.title, data.summary || null, data.body || null, data.event_date, data.cover_media_id, data.published, id]);
  if (old.cover_media_id && old.cover_media_id !== data.cover_media_id) await deleteMediaIfUnused(old.cover_media_id);
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req, { params }) {
  if (!(await getSession())) return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });
  const id = Number(params.id);
  const [old] = await query(`DELETE FROM activities WHERE id=$1 RETURNING cover_media_id`, [id]);
  if (old?.cover_media_id) await deleteMediaIfUnused(old.cover_media_id);
  return NextResponse.json({ ok: true });
}
