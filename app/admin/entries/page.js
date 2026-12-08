import { listEntries } from '@/lib/data';
import { SECTIONS } from '@/lib/content';
import CrudManager from '@/components/CrudManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'CV, publications & links' };

const FIELDS = [
  { key: 'title', label: 'Title', type: 'text', required: true },
  { key: 'group_name', label: 'Group heading', type: 'text', hint: '(e.g. “Staff Counselling, Mental Health & Psychosocial Support”)', only: ['credential'] },
  { key: 'organization', label: 'Organisation / journal / source', type: 'text' },
  { key: 'location', label: 'Location', type: 'text', only: ['experience', 'academic', 'education'] },
  { key: 'period', label: 'Period or year', type: 'text', hint: '(e.g. Jul 2024–Aug 2026)' },
  { key: 'description', label: 'Details', type: 'textarea', rows: 6, hint: '(one bullet point per line; for publications, put the authors here)', only: ['experience', 'academic', 'education', 'publication', 'credential', 'media'] },
  { key: 'link_url', label: 'Link', type: 'text', hint: '(optional)', only: ['publication', 'media', 'booklink', 'credential'] },
  { key: 'sort_order', label: 'Order on the page (small numbers first)', type: 'number' },
];
const BLANK = { group_name: '', title: '', organization: '', location: '', period: '', description: '', link_url: '', sort_order: 0 };

export default async function Entries() {
  const items = (await listEntries()).map((i) => ({ ...i, _title: i.title, _meta: [i.organization, i.period].filter(Boolean).join(' · ') }));
  return (
    <>
      <h1>CV, publications &amp; links</h1>
      <p className="note">Choose a tab, then add or edit items. Experience, publications and credentials appear in the order set by the “Order” number.</p>
      <CrudManager
        resource="entries" items={items} fields={FIELDS} blank={BLANK}
        tabs={SECTIONS} tabKey="section"
        hints={{
          publication: 'For a publication: title above, authors in “Details”, journal in “Organisation”, year in “Period”, and a link.',
          credential: 'Items with the same “Group heading” are shown together.',
          booklink: 'Quick links shown beside the book (video, articles, purchase page…).',
          affiliation: 'A membership or affiliation (shown in the skills section).',
        }}
      />
    </>
  );
}
