import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { unreadCount } from '@/lib/data';
import LogoutButton from '@/components/LogoutButton';

export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }) {
  const session = await requireAdmin('/admin');
  let unread = 0;
  try { unread = await unreadCount(); } catch {}
  return (
    <div className="container admin-shell">
      <aside className="admin-side">
        <p className="who">Signed in as<br /><strong>{session.name}</strong></p>
        <nav>
          <Link href="/admin">Dashboard</Link>
          <Link href="/admin/site">Site text &amp; photos</Link>
          <Link href="/admin/entries">CV, publications &amp; links</Link>
          <Link href="/admin/stats">Impact figures</Link>
          <Link href="/admin/pillars">Expertise pillars</Link>
          <Link href="/admin/updates">Updates</Link>
          <Link href="/admin/gallery">Gallery</Link>
          <Link href="/admin/messages">Messages{unread > 0 && <span className="badge">{unread}</span>}</Link>
          <Link href="/admin/account">Change password</Link>
          <Link href="/" target="_blank">View site ↗</Link>
        </nav>
        <LogoutButton />
      </aside>
      <div className="admin-main">{children}</div>
    </div>
  );
}
