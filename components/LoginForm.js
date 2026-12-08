'use client';
import { useState } from 'react';

export default function LoginForm({ next }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setError(''); setBusy(true);
    const body = Object.fromEntries(new FormData(e.target).entries());
    const res = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { setError(data.error || 'Something went wrong.'); setBusy(false); return; }
    window.location.href = next && next.startsWith('/') && !next.startsWith('//') ? next : '/admin';
  }
  return (
    <form className="form card" onSubmit={submit}>
      <h1>Admin login</h1>
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
      {error && <p className="error">{error}</p>}
      <button className="btn" disabled={busy}>{busy ? 'Please wait…' : 'Log in'}</button>
    </form>
  );
}
