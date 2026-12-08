'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { uploadImage } from './ImageUploader';

export default function GalleryManager({ items }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [captions, setCaptions] = useState(Object.fromEntries(items.map((i) => [i.id, i.caption || ''])));

  async function add(e) {
    const files = [...(e.target.files || [])];
    e.target.value = '';
    if (!files.length) return;
    setBusy(true); setError('');
    try {
      for (const f of files) {
        const mediaId = await uploadImage(f);
        const res = await fetch('/api/gallery', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mediaId }) });
        if (!res.ok) throw new Error('Could not add a photo.');
      }
      router.refresh();
    } catch (err) { setError(err.message || 'Upload failed.'); }
    setBusy(false);
  }
  async function saveCaption(id) {
    await fetch(`/api/gallery/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ caption: captions[id] }) });
    router.refresh();
  }
  async function move(id, dir) {
    await fetch(`/api/gallery/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ move: dir }) });
    router.refresh();
  }
  async function remove(id) {
    if (!confirm('Remove this photo from the gallery?')) return;
    await fetch(`/api/gallery/${id}`, { method: 'DELETE' });
    router.refresh();
  }

  return (
    <>
      <div className="actions" style={{ alignItems: 'center' }}>
        <label className="btn" style={{ cursor: 'pointer' }}>
          {busy ? 'Uploading…' : '+ Add photos'}
          <input type="file" accept="image/jpeg,image/png,image/webp" multiple hidden onChange={add} disabled={busy} />
        </label>
      </div>
      {error && <p className="error">{error}</p>}
      {items.length === 0 ? <p className="note">No photos yet.</p> : (
        <div className="admin-gallery">
          {items.map((it, i) => (
            <div key={it.id} className="card ag-item">
              <img src={`/api/media/${it.media_id}`} alt="" loading="lazy" />
              <input value={captions[it.id] ?? ''} placeholder="Caption" onChange={(e) => setCaptions((p) => ({ ...p, [it.id]: e.target.value }))} onBlur={() => (captions[it.id] || '') !== (it.caption || '') && saveCaption(it.id)} />
              <div className="actions">
                <button className="btn btn-sm btn-ghost" disabled={i === 0} onClick={() => move(it.id, 'up')} title="Move earlier">←</button>
                <button className="btn btn-sm btn-ghost" disabled={i === items.length - 1} onClick={() => move(it.id, 'down')} title="Move later">→</button>
                <button className="btn btn-sm btn-danger" onClick={() => remove(it.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
