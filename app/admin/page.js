import Link from 'next/link';
import { adminCounts } from '@/lib/data';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin dashboard' };

export default async function AdminHome() {
  const c = await adminCounts();
  return (
    <>
      <h1>Dashboard</h1>
      <div className="stats">
        <Link href="/admin/entries"><strong>{c.entries}</strong><span>CV &amp; publication items</span></Link>
        <Link href="/admin/stats"><strong>{c.stats}</strong><span>Impact figures</span></Link>
        <Link href="/admin/updates"><strong>{c.updates}</strong><span>Updates</span></Link>
        <Link href="/admin/gallery"><strong>{c.gallery}</strong><span>Gallery photos</span></Link>
        <Link href="/admin/messages"><strong>{c.unread}</strong><span>Unread messages</span></Link>
      </div>
      <h2>What would you like to do?</h2>
      <ul className="todo">
        <li><Link href="/admin/site">Change the biography, headline, contact details, links and photos</Link></li>
        <li><Link href="/admin/entries">Add or edit experience, education, credentials, publications and media links</Link></li>
        <li><Link href="/admin/stats">Edit the impact figures (and choose which show at the top)</Link></li>
        <li><Link href="/admin/pillars">Edit the five expertise pillars</Link></li>
        <li><Link href="/admin/updates/new">Post a news update</Link></li>
      </ul>
    </>
  );
}
