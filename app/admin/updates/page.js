import Link from 'next/link';
import { listActivities } from '@/lib/data';
import ActivityRowActions from '@/components/ActivityRowActions';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Updates' };

export default async function AdminUpdates() {
  const items = await listActivities({ includeUnpublished: true });
  return (
    <>
      <div className="section-head"><h1>Updates</h1><Link href="/admin/updates/new" className="btn">+ New update</Link></div>
      {items.length === 0 ? <p className="note">No updates yet. Post the first one.</p> : (
        <div className="table-wrap"><table>
          <thead><tr><th>Activity</th><th>Date</th><th>Status</th><th></th></tr></thead>
          <tbody>{items.map((a) => (
            <tr key={a.id}>
              <td><Link href={`/updates/${a.id}`} target="_blank">{a.title}</Link></td>
              <td>{a.date_label}</td>
              <td><span className={`status ${a.published ? 'status-published' : 'status-closed'}`}>{a.published ? 'Published' : 'Hidden'}</span></td>
              <td><ActivityRowActions id={a.id} /></td>
            </tr>))}
          </tbody></table></div>
      )}
    </>
  );
}
