import { listStats } from '@/lib/data';
import CrudManager from '@/components/CrudManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Impact figures' };

const FIELDS = [
  { key: 'value', label: 'Figure', type: 'text', required: true, hint: '(e.g. 45+, 4,000+, 500 hours)' },
  { key: 'label', label: 'What it measures', type: 'text', required: true },
  { key: 'in_hero', label: 'Also show at the very top of the home page', type: 'checkbox' },
  { key: 'sort_order', label: 'Order (small numbers first)', type: 'number' },
];

export default async function Stats() {
  const items = (await listStats()).map((i) => ({ ...i, _title: `${i.value} — ${i.label}`, _meta: i.in_hero ? 'Shown at the top of the home page' : '' }));
  return (
    <>
      <h1>Impact figures</h1>
      <p className="note">These appear under “Impact at a glance”. Tick “show at the top” for the two or three most important ones.</p>
      <CrudManager resource="stats" items={items} fields={FIELDS} blank={{ value: '', label: '', in_hero: false, sort_order: 0 }} />
    </>
  );
}
