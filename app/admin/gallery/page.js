import { listGallery } from '@/lib/data';
import GalleryManager from '@/components/GalleryManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Gallery' };

export default async function AdminGallery() {
  const items = await listGallery();
  return (<><h1>Gallery</h1><p className="note">Photos are shrunk automatically before upload. Use the arrows to change the order.</p><GalleryManager key={items.map((i) => i.id + ':' + i.sort_order).join(',')} items={items} /></>);
}
