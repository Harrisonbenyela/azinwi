import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { RESOURCES, cleanResource } from '@/lib/content';

// Create an entry / stat / pillar
export async function POST(req, { params }) {
  if (!(await getSession())) return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });

  const { resource } = await params;
  const cfg = RESOURCES[resource];
  if (!cfg) return NextResponse.json({ error: 'Unknown resource.' }, { status: 404 });

  const { data, error } = cleanResource(resource, await req.json().catch(() => ({})));
  if (error) return NextResponse.json({ error }, { status: 400 });

  const cols = Object.keys(data);
  if (cols.length === 0) return NextResponse.json({ error: 'No data provided.' }, { status: 400 });

  const [row] = await query(
    `INSERT INTO ${cfg.table} (${cols.join(',')}) VALUES (${cols.map((_, i) => `$${i + 1}`).join(',')}) RETURNING id`,
    cols.map((c) => data[c])
  );
  return NextResponse.json({ ok: true, id: row.id });
}
