import { notFound } from 'next/navigation';
import { getActivity } from '@/lib/data';
import ActivityForm from '@/components/ActivityForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Edit update' };

export default async function EditActivity({ params }) {
  const a = await getActivity(Number(params.id));
  if (!a) notFound();
  return (<><h1>Edit update</h1><ActivityForm initial={a} /></>);
}
