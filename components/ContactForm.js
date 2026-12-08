'use client';
import { useState } from 'react';
import { CONTACT_TOPICS } from '@/lib/constants';

export default function ContactForm({ defaultTopic = '' }) {
  const [state, setState] = useState({ busy: false, error: '', done: false });
  const initial = CONTACT_TOPICS.some((t) => t.value === defaultTopic) ? defaultTopic : 'assignment';

  async function submit(e) {
    e.preventDefault();
    const form = e.target;
    setState({ busy: true, error: '', done: false });
    const body = Object.fromEntries(new FormData(form).entries());
    body.subject = CONTACT_TOPICS.find((t) => t.value === body.topic)?.label || '';
    const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { setState({ busy: false, error: data.error || 'Something went wrong.', done: false }); return; }
    form.reset();
    setState({ busy: false, error: '', done: true });
  }

  if (state.done) return <div className="success"><strong>Thank you.</strong> Your message has been sent and will be answered as soon as possible.</div>;
  return (
    <form className="form" onSubmit={submit}>
      <label>I would like to
        <select name="topic" defaultValue={initial} key={initial}>
          {CONTACT_TOPICS.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </label>
      <div className="row">
        <label>Your name<input name="name" required autoComplete="name" /></label>
        <label>Organisation <span className="opt">(optional)</span><input name="organisation" autoComplete="organization" /></label>
      </div>
      <div className="row">
        <label>Email<input name="email" type="email" autoComplete="email" /></label>
        <label>Phone / WhatsApp<input name="phone" type="tel" autoComplete="tel" /></label>
      </div>
      <label>Message<textarea name="message" rows={5} required /></label>
      <input name="website" tabIndex={-1} autoComplete="off" style={{ position: 'absolute', left: '-9999px', opacity: 0 }} aria-hidden="true" />
      {state.error && <p className="error">{state.error}</p>}
      <button className="btn" disabled={state.busy}>{state.busy ? 'Sending…' : 'Send message'}</button>
    </form>
  );
}
