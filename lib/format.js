export const mediaUrl = (id) => `/api/media/${id}`;
export const paragraphs = (text = '') => text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
export const lines = (text = '') => text.split('\n').map((l) => l.trim()).filter(Boolean);
// "Group | a; b; c"  ->  { head: 'Group', items: ['a','b','c'] }
export const pipeLines = (text = '') =>
  lines(text).map((l) => {
    const i = l.indexOf('|');
    if (i === -1) return { head: '', items: l.split(';').map((x) => x.trim()).filter(Boolean) };
    return { head: l.slice(0, i).trim(), items: l.slice(i + 1).split(';').map((x) => x.trim()).filter(Boolean) };
  });
export const safeUrl = (u = '') => (/^https?:\/\//i.test(u) ? u : '');
export const initials = (name = '') =>
  name.split(/\s+/).filter((w) => w && !/^dr\.?$/i.test(w)).map((w) => w[0].toUpperCase()).slice(0, 3).join('');
