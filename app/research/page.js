import { getSettings, listEntries } from '@/lib/data';
import Bibliography from '@/components/Bibliography';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Research & Publications' };

export default async function Research() {
  const s = await getSettings();
  let items = [], dbError = false;
  try { items = await listEntries('publication'); } catch (e) { console.error(e); dbError = true; }
  return (
    <div className="container narrow-wide section">
      <h1 className="sec-title">Research &amp; publications</h1>
      {s.research_interests && <p className="center-text"><strong>Research interests:</strong> {s.research_interests}</p>}
      {dbError ? <p className="note">Could not load publications right now.</p> : <Bibliography items={items} />}
    </div>
  );
}
