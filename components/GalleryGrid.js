'use client';
import { useEffect, useState } from 'react';

export default function GalleryGrid({ items }) {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i + 1) % items.length);
      if (e.key === 'ArrowLeft') setOpen((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, items.length]);

  return (
    <>
      <div className="gallery">
        {items.map((it, i) => (
          <button key={it.id} className="g-item" onClick={() => setOpen(i)} aria-label={it.caption || 'Open photo'}>
            <img src={`/api/media/${it.media_id}`} alt={it.caption || ''} loading="lazy" />
            {it.caption && <span>{it.caption}</span>}
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <button className="lb-btn lb-close" onClick={() => setOpen(null)} aria-label="Close">✕</button>
          {items.length > 1 && <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + items.length) % items.length); }} aria-label="Previous">‹</button>}
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={`/api/media/${items[open].media_id}`} alt={items[open].caption || ''} />
            {items[open].caption && <figcaption>{items[open].caption}</figcaption>}
          </figure>
          {items.length > 1 && <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % items.length); }} aria-label="Next">›</button>}
        </div>
      )}
    </>
  );
}
