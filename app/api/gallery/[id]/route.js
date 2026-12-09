import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { clean } from '@/lib/validate';
import { deleteMediaIfUnused } from '@/lib/data';

export async function PATCH(req, { params }) {
  if (!(await getSession())) return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });

  const { id } = await params;
  const galleryId = Number(id);
  if (!Number.isInteger(galleryId) || galleryId <= 0) {
    return NextResponse.json({ error: 'Invalid ID.' }, { status: 400 });
  }

  const b = await req.json().catch(() => ({}));
  if (typeof b.caption === 'string') {
    await query(`UPDATE gallery_items SET caption=$1 WHERE id=$2`, [clean(b.caption, 300) || null, galleryId]);
  }
  if (b.move === 'up' || b.move === 'down') {
    // swap sort_order with the neighbour
    const [cur] = await query(`SELECT id, sort_order FROM gallery_items WHERE id=$1`, [galleryId]);
    if (cur) {
      const [nb] = await query(
        b.move === 'up'
          ? `SELECT id, sort_order FROM gallery_items WHERE (sort_order, id) < ($1, $2) ORDER BY sort_order DESC, id DESC LIMIT 1`
          : `SELECT id, sort_order FROM gallery_items WHERE (sort_order, id) > ($1, $2) ORDER BY sort_order ASC, id ASC LIMIT 1`,
        [cur.sort_order, cur.id]
      );
      if (nb) {
        // if both share a sort_order, nudge so the swap is visible
        const a = cur.sort_order, c = nb.sort_order === cur.sort_order ? (b.move === 'up' ? a - 1 : a + 1) : nb.sort_order;
        await query(`UPDATE gallery_items SET sort_order=$1 WHERE id=$2`, [c, cur.id]);
        await query(`UPDATE gallery_items SET sort_order=$1 WHERE id=$2`, [a, nb.id]);
      }
    }
  }
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req, { params }) {
  if (!(await getSession())) return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });

  const { id } = await params;
  const galleryId = Number(id);
  if (!Number.isInteger(galleryId) || galleryId <= 0) {
    return NextResponse.json({ error: 'Invalid ID.' }, { status: 400 });
  }

  const [old] = await query(`DELETE FROM gallery_items WHERE id=$1 RETURNING media_id`, [galleryId]);
  if (old) await deleteMediaIfUnused(old.media_id);
  return NextResponse.json({ ok: true });
}