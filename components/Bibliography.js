'use client';
import { useState } from 'react';

export default function Bibliography({ items }) {
  const [q, setQ] = useState('');
  const needle = q.trim().toLowerCase();
  const shown = needle
    ? items.filter((p) => [p.title, p.description, p.organization, p.period].filter(Boolean).join(' ').toLowerCase().includes(needle))
    : items;
  return (
    <>
      <input className="bib-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by title, author, journal or year…" aria-label="Search publications" />
      <p className="count">{shown.length} of {items.length} publications</p>
      {shown.length === 0 ? <p className="note">No publications match your search.</p> : (
        <ol className="bib">
          {shown.map((p) => (
            <li key={p.id}>
              <span className="bib-year">{p.period}</span>
              <div>
                <strong>{p.title}</strong>
                <div className="bib-meta">{[p.description, p.organization].filter(Boolean).join(' · ')}</div>
                {p.link_url && <a href={p.link_url} target="_blank" rel="noopener noreferrer">View publication ↗</a>}
              </div>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
