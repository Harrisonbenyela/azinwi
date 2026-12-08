import { listPillars } from '@/lib/data';
import CrudManager from '@/components/CrudManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Expertise pillars' };

const FIELDS = [
  { key: 'title', label: 'Title', type: 'text', required: true },
  { key: 'description', label: 'Description', type: 'textarea', rows: 5 },
  { key: 'sort_order', label: 'Order (small numbers first)', type: 'number' },
];

export default async function Pillars() {
  const items = (await listPillars()).map((i) => ({ ...i, _title: i.title, _meta: (i.description || '').slice(0, 110) }));
  return (
    <>
      <h1>Expertise pillars</h1>
      <CrudManager resource="pillars" items={items} fields={FIELDS} blank={{ title: '', description: '', sort_order: 0 }} />
    </>
  );
}
