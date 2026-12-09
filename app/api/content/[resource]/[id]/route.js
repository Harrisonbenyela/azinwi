import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { RESOURCES, cleanResource } from '@/lib/content';

export async function PATCH(req, { params }) {
  if (!(await getSession())) return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });

  const { resource, id } = await params;
  const cfg = RESOURCES[resource];
  if (!cfg) return NextResponse.json({ error: 'Unknown resource.' }, { status: 404 });

  const itemId = Number(id);
  if (!Number.isInteger(itemId) || itemId <= 0) {
    return NextResponse.json({ error: 'Invalid ID.' }, { status: 400 });
  }

  const { data, error } = cleanResource(resource, await req.json().catch(() => ({})));
  if (error) return NextResponse.json({ error }, { status: 400 });

  const cols = Object.keys(data);
  if (cols.length === 0) return NextResponse.json({ ok: true });

  await query(
    `UPDATE ${cfg.table} SET ${cols.map((c, i) => `${c}=$${i + 1}`).join(',')} WHERE id=$${cols.length + 1}`,
    [...cols.map((c) => data[c]), itemId]
  );
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req, { params }) {
  if (!(await getSession())) return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });

  const { resource, id } = await params;
  const cfg = RESOURCES[resource];
  if (!cfg) return NextResponse.json({ error: 'Unknown resource.' }, { status: 404 });

  const itemId = Number(id);
  if (!Number.isInteger(itemId) || itemId <= 0) {
    return NextResponse.json({ error: 'Invalid ID.' }, { status: 400 });
  }

  await query(`DELETE FROM ${cfg.table} WHERE id=$1`, [itemId]);
  return NextResponse.json({ ok: true });
}