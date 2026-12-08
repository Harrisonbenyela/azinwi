'use client';
import { useRouter } from 'next/navigation';

export default function MessageActions({ id, isRead }) {
  const router = useRouter();
  async function toggle() {
    await fetch(`/api/messages/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ is_read: !isRead }) });
    router.refresh();
  }
  async function remove() {
    if (!confirm('Delete this message?')) return;
    await fetch(`/api/messages/${id}`, { method: 'DELETE' });
    router.refresh();
  }
  return (
    <div className="actions">
      <button className="btn btn-sm btn-ghost" onClick={toggle}>{isRead ? 'Mark unread' : 'Mark read'}</button>
      <button className="btn btn-sm btn-danger" onClick={remove}>Delete</button>
    </div>
  );
}
