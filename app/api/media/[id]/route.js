import { query } from '@/lib/db';

// Public: serves an uploaded image. Ids are never re-used, so it can be cached for a long time.

export async function GET(req, { params }) {
  const { id } = await params;
  const mediaId = Number(id);

  if (!Number.isInteger(mediaId) || mediaId <= 0) {
    return new Response('Not found', { status: 404 });
  }

  const rows = await query(`SELECT mime, encode(data,'base64') AS b64 FROM media WHERE id=$1`, [mediaId]);
  if (!rows[0]) {
    return new Response('Not found', { status: 404 });
  }

  return new Response(Buffer.from(rows[0].b64, 'base64'), {
    headers: {
      'Content-Type': rows[0].mime,
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
