'use client';
import { useState } from 'react';

export default function PasswordForm() {
  const [state, setState] = useState({ busy: false, error: '', done: false });
  async function submit(e) {
    e.preventDefault();
    const form = e.target;
    setState({ busy: true, error: '', done: false });
    const body = Object.fromEntries(new FormData(form).entries());
    const res = await fetch('/api/account/password', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { setState({ busy: false, error: data.error || 'Could not change password.', done: false }); return; }
    form.reset();
    setState({ busy: false, error: '', done: true });
  }
  return (
    <form className="form card" onSubmit={submit}>
      <label>Current password<input name="current" type="password" required autoComplete="current-password" /></label>
      <label>New password<input name="next" type="password" required minLength={8} autoComplete="new-password" /><small>At least 8 characters.</small></label>
      {state.error && <p className="error">{state.error}</p>}
      {state.done && <p className="success">Password changed.</p>}
      <button className="btn" disabled={state.busy}>{state.busy ? 'Saving…' : 'Change password'}</button>
    </form>
  );
}
