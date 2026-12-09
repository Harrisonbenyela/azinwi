import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function PATCH(req, { params }) {
  if (!(await getSession())) return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });

  const { id } = await params;
  const messageId = Number(id);
  if (!Number.isInteger(messageId) || messageId <= 0) {
    return NextResponse.json({ error: 'Invalid ID.' }, { status: 400 });
  }

  const b = await req.json().catch(() => ({}));
  await query(`UPDATE messages SET is_read=$1 WHERE id=$2`, [b.is_read !== false, messageId]);
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req, { params }) {
  if (!(await getSession())) return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });

  const { id } = await params;
  const messageId = Number(id);
  if (!Number.isInteger(messageId) || messageId <= 0) {
    return NextResponse.json({ error: 'Invalid ID.' }, { status: 400 });
  }

  await query(`DELETE FROM messages WHERE id=$1`, [messageId]);
  return NextResponse.json({ ok: true });
}