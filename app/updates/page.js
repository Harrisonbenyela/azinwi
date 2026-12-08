import Link from 'next/link';
import { listActivities } from '@/lib/data';
import { mediaUrl } from '@/lib/format';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Updates' };

export default async function Updates() {
  let items = [], dbError = false;
  try { items = await listActivities(); } catch (e) { console.error(e); dbError = true; }
  return (
    <div className="container section">
      <h1 className="sec-title">Latest updates</h1>
      {dbError ? <p className="note">Could not load updates right now.</p>
        : items.length === 0 ? <p className="note">No updates have been posted yet.</p> : (
        <div className="grid">
          {items.map((a) => (
            <Link key={a.id} href={`/updates/${a.id}`} className="card act-card">
              {a.cover_media_id && <img src={mediaUrl(a.cover_media_id)} alt="" loading="lazy" />}
              <div className="act-body"><span className="date">{a.date_label}</span><h3>{a.title}</h3>{a.summary && <p>{a.summary}</p>}</div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
