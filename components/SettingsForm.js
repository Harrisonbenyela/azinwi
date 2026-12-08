'use client';
import { useState } from 'react';
import { SETTING_FIELDS } from '@/lib/constants';
import ImageUploader from './ImageUploader';

export default function SettingsForm({ initial }) {
  const [values, setValues] = useState(initial);
  const [state, setState] = useState({ busy: false, error: '', saved: false });
  const set = (k, v) => { setValues((p) => ({ ...p, [k]: v })); setState((s) => ({ ...s, saved: false })); };

  async function save(e) {
    e.preventDefault();
    setState({ busy: true, error: '', saved: false });
    const res = await fetch('/api/settings', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ values }) });
    const data = await res.json().catch(() => ({}));
    setState({ busy: false, error: res.ok ? '' : data.error || 'Could not save.', saved: res.ok });
  }

  const groups = [...new Set(SETTING_FIELDS.map((f) => f.group))];
  const slug = (g) => 'grp-' + g.toLowerCase().replace(/[^a-z]+/g, '-');
  return (
    <form className="form" onSubmit={save}>
      <nav className="jump">
        <span>Jump to:</span>
        {groups.map((g) => <a key={g} href={`#${slug(g)}`}>{g.replace(/ \(.*\)/, '')}</a>)}
      </nav>
      {groups.map((g) => (
        <fieldset key={g} className="card" id={slug(g)}>
          <legend>{g}</legend>
          {SETTING_FIELDS.filter((f) => f.group === g).map((f) =>
            f.type === 'image' ? (
              <ImageUploader key={f.key} label={f.label} value={values[f.key]} onChange={(v) => set(f.key, v)} />
            ) : (
              <label key={f.key}>{f.label}
                {f.type === 'textarea'
                  ? <textarea rows={['about_text', 'frameworks_text', 'assignments_text', 'digital_text'].includes(f.key) ? 8 : 4} value={values[f.key]} onChange={(e) => set(f.key, e.target.value)} />
                  : <input value={values[f.key]} onChange={(e) => set(f.key, e.target.value)} />}
              </label>
            )
          )}
        </fieldset>
      ))}
      {state.error && <p className="error">{state.error}</p>}
      {state.saved && <p className="success">Saved. The public site is updated.</p>}
      <div className="sticky-save"><button className="btn" disabled={state.busy}>{state.busy ? 'Saving…' : 'Save changes'}</button></div>
    </form>
  );
}
