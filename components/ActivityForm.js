'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ImageUploader from './ImageUploader';

export default function ActivityForm({ initial = null }) {
  const router = useRouter();
  const [v, setV] = useState({
    title: initial?.title || '', summary: initial?.summary || '', body: initial?.body || '',
    event_date: initial?.event_date || new Date().toISOString().slice(0, 10),
    cover_media_id: initial?.cover_media_id ? String(initial.cover_media_id) : '',
    published: initial ? initial.published : true,
  });
  const [state, setState] = useState({ busy: false, error: '' });
  const set = (k, val) => setV((p) => ({ ...p, [k]: val }));

  async function save(e) {
    e.preventDefault();
    setState({ busy: true, error: '' });
    const res = await fetch(initial ? `/api/activities/${initial.id}` : '/api/activities', {
      method: initial ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(v) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { setState({ busy: false, error: data.error || 'Could not save.' }); return; }
    router.push('/admin/updates'); router.refresh();
  }

  return (
    <form className="form card" onSubmit={save}>
      <label>Title<input required value={v.title} onChange={(e) => set('title', e.target.value)} maxLength={200} /></label>
      <div className="row">
        <label>Date<input type="date" value={v.event_date} onChange={(e) => set('event_date', e.target.value)} /></label>
        <label className="check"><input type="checkbox" checked={v.published} onChange={(e) => set('published', e.target.checked)} /> Show on the public site</label>
      </div>
      <label>Short summary (shown on cards)<textarea rows={2} maxLength={600} value={v.summary} onChange={(e) => set('summary', e.target.value)} /></label>
      <label>Full story <span className="opt">(optional – separate paragraphs with a blank line)</span><textarea rows={9} value={v.body} onChange={(e) => set('body', e.target.value)} /></label>
      <ImageUploader label="Cover photo (optional)" value={v.cover_media_id} onChange={(id) => set('cover_media_id', id)} />
      {state.error && <p className="error">{state.error}</p>}
      <button className="btn" disabled={state.busy}>{state.busy ? 'Saving…' : initial ? 'Save changes' : 'Publish update'}</button>
    </form>
  );
}
