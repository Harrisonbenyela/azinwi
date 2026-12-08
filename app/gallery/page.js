import { listGallery } from '@/lib/data';
import GalleryGrid from '@/components/GalleryGrid';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Gallery' };

export default async function Gallery() {
  let items = [], dbError = false;
  try { items = await listGallery(); } catch (e) { console.error(e); dbError = true; }
  return (
    <div className="container section">
      <h1 className="sec-title">Gallery</h1>
      {dbError ? <p className="note">Could not load the gallery right now.</p>
        : items.length === 0 ? <p className="note">No photos yet.</p> : <GalleryGrid items={items} />}
    </div>
  );
}
