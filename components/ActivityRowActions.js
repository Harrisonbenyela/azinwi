'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ActivityRowActions({ id }) {
  const router = useRouter();
  async function remove() {
    if (!confirm('Delete this update? This cannot be undone.')) return;
    await fetch(`/api/activities/${id}`, { method: 'DELETE' });
    router.refresh();
  }
  return (
    <div className="actions">
      <Link href={`/admin/updates/${id}`} className="btn btn-sm btn-ghost">Edit</Link>
      <button className="btn btn-sm btn-danger" onClick={remove}>Delete</button>
    </div>
  );
}
