import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getActivity } from '@/lib/data';
import { getSession } from '@/lib/auth';
import { mediaUrl, paragraphs } from '@/lib/format';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  try {
    const { id } = await params;
    const activityId = Number(id);
    if (!Number.isInteger(activityId) || activityId <= 0) return { title: 'Update' };
    return { title: (await getActivity(activityId))?.title || 'Update' };
  } catch {
    return { title: 'Activity' };
  }
}

export default async function ActivityPage({ params }) {
  const { id } = await params;
  const activityId = Number(id);
  if (!Number.isInteger(activityId) || activityId <= 0) notFound();

  const a = await getActivity(activityId);
  if (!a) notFound();
  if (!a.published && !(await getSession())) notFound();

  return (
    <article className="container narrow-wide section">
      <Link href="/updates" className="back">← All updates</Link>
      {!a.published && <p className="note">Preview – this update is hidden from the public.</p>}
      <p className="date">{a.date_label}</p>
      <h1>{a.title}</h1>
      {a.cover_media_id && <img className="cover" src={mediaUrl(a.cover_media_id)} alt="" />}
      {a.summary && <p className="lead-dark">{a.summary}</p>}
      {paragraphs(a.body || '').map((p, i) => <p key={i}>{p}</p>)}
    </article>
  );
}
