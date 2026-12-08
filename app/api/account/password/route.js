import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { query } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function POST(req) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  const current = typeof b.current === 'string' ? b.current : '';
  const next = typeof b.next === 'string' ? b.next : '';
  if (next.length < 8) return NextResponse.json({ error: 'New password must be at least 8 characters.' }, { status: 400 });
  const [admin] = await query(`SELECT password_hash FROM admins WHERE id=$1`, [session.id]);
  if (!admin || !(await bcrypt.compare(current, admin.password_hash))) {
    return NextResponse.json({ error: 'Your current password is incorrect.' }, { status: 400 });
  }
  await query(`UPDATE admins SET password_hash=$1 WHERE id=$2`, [await bcrypt.hash(next, 10), session.id]);
  return NextResponse.json({ ok: true });
}
