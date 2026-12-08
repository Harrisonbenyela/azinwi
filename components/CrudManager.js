'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

// Generic list editor used for CV entries, impact figures and expertise pillars.
// fields: [{ key, label, type: text|textarea|number|checkbox|select, options, hint, only: [tabs] }]
export default function CrudManager({ resource, items, fields, tabs = null, tabKey = 'section', blank, hints = null }) {
  const router = useRouter();
  const [tab, setTab] = useState(tabs ? tabs[0].value : null);
  const [form, setForm] = useState({ ...blank, ...(tabs ? { [tabKey]: tabs[0].value } : {}) });
  const [editId, setEditId] = useState(null);
  const [state, setState] = useState({ busy: false, error: '' });
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const shown = tabs ? items.filter((i) => i[tabKey] === tab) : items;
  const visible = fields.filter((f) => !f.only || f.only.includes(form[tabKey]));

  function reset(t = tab) { setEditId(null); setForm({ ...blank, ...(tabs ? { [tabKey]: t } : {}) }); setState({ busy: false, error: '' }); }
  function pickTab(t) { setTab(t); reset(t); }

  async function save(e) {
    e.preventDefault();
    setState({ busy: true, error: '' });
    const res = await fetch(editId ? `/api/content/${resource}/${editId}` : `/api/content/${resource}`, {
      method: editId ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { setState({ busy: false, error: data.error || 'Could not save.' }); return; }
    reset(); router.refresh();
  }
  function edit(it) {
    setEditId(it.id);
    const f = { ...blank };
    for (const k of Object.keys(blank)) f[k] = it[k] ?? blank[k];
    if (tabs) f[tabKey] = it[tabKey];
    setForm(f);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  async function remove(id) {
    if (!confirm('Delete this item? This cannot be undone.')) return;
    await fetch(`/api/content/${resource}/${id}`, { method: 'DELETE' });
    if (editId === id) reset();
    router.refresh();
  }

  return (
    <>
      {tabs && (
        <div className="tabs" style={{ justifyContent: 'flex-start' }}>
          {tabs.map((t) => (
            <button key={t.value} type="button" className={`tab-btn ${tab === t.value ? 'on' : ''}`} onClick={() => pickTab(t.value)}>
              {t.label} <span className="count">{items.filter((i) => i[tabKey] === t.value).length}</span>
            </button>
          ))}
        </div>
      )}
      <form className="form card" onSubmit={save}>
        <h2>{editId ? 'Edit item' : 'Add an item'}</h2>
        {hints && <p className="hint">{hints[form[tabKey]] || ''}</p>}
        {visible.map((f) => f.type === 'checkbox' ? (
          <label key={f.key} className="check"><input type="checkbox" checked={!!form[f.key]} onChange={(e) => set(f.key, e.target.checked)} /> {f.label}</label>
        ) : (
          <label key={f.key}>{f.label}{f.hint && <span className="opt"> {f.hint}</span>}
            {f.type === 'textarea' ? <textarea rows={f.rows || 4} value={form[f.key] ?? ''} onChange={(e) => set(f.key, e.target.value)} />
              : f.type === 'select' ? <select value={form[f.key]} onChange={(e) => set(f.key, e.target.value)}>{f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
              : <input type={f.type === 'number' ? 'number' : 'text'} value={form[f.key] ?? ''} required={f.required} onChange={(e) => set(f.key, e.target.value)} />}
          </label>
        ))}
        {state.error && <p className="error">{state.error}</p>}
        <div className="actions">
          <button className="btn" disabled={state.busy}>{state.busy ? 'Saving…' : editId ? 'Save changes' : 'Add item'}</button>
          {editId && <button type="button" className="btn btn-ghost" onClick={() => reset()}>Cancel</button>}
        </div>
      </form>

      {shown.length === 0 ? <p className="note">Nothing here yet. Add the first item above.</p> : (
        <div className="table-wrap"><table><tbody>
          {shown.map((it) => (
            <tr key={it.id}>
              <td><strong>{it._title}</strong>{it._meta && <><br /><small>{it._meta}</small></>}</td>
              <td className="actions-cell">
                <button className="btn btn-sm btn-ghost" onClick={() => edit(it)}>Edit</button>{' '}
                <button className="btn btn-sm btn-danger" onClick={() => remove(it.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody></table></div>
      )}
    </>
  );
}
