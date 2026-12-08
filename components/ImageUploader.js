'use client';
import { useState } from 'react';

// Shrinks the chosen photo in the browser (max 1600px) and uploads it. Calls onChange(mediaId).
export async function uploadImage(file, maxSize = 1600) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
  const res = await fetch('/api/media', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ filename: file.name, mime: 'image/jpeg', data: dataUrl.split(',')[1] }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Upload failed.');
  return data.id;
}

export default function ImageUploader({ value, onChange, label = 'Photo' }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function pick(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError(''); setBusy(true);
    try { onChange(String(await uploadImage(file))); }
    catch (err) { setError(err.message || 'Upload failed.'); }
    setBusy(false);
  }

  return (
    <div className="uploader">
      <span className="lbl">{label}</span>
      {value ? <img src={`/api/media/${value}`} alt="" className="preview" /> : <div className="preview empty">No photo yet</div>}
      <div className="uploader-actions">
        <label className="btn btn-sm btn-ghost">
          {busy ? 'Uploading…' : value ? 'Change photo' : 'Choose photo'}
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={pick} hidden disabled={busy} />
        </label>
        {value && <button type="button" className="btn btn-sm btn-danger" onClick={() => onChange('')}>Remove</button>}
      </div>
      {error && <p className="error">{error}</p>}
    </div>
  );
}
