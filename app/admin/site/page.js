import { getSettings } from '@/lib/data';
import SettingsForm from '@/components/SettingsForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Site text & photos' };

export default async function SiteText() {
  const s = await getSettings();
  return (
    <>
      <h1>Site text &amp; photos</h1>
      <p className="note">Every piece of text on the home page can be edited here, and the portrait, biography photo and book photo can be replaced. Use <strong>Save changes</strong> at the bottom when you are done.</p>
      <SettingsForm initial={s} />
    </>
  );
}
