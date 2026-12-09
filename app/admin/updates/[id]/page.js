import { notFound } from 'next/navigation';
import { getActivity } from '@/lib/data';
import ActivityForm from '@/components/ActivityForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Edit update' };

export default async function EditActivity({ params }) {
  const { id } = await params;
  const activityId = Number(id);
  if (!Number.isInteger(activityId) || activityId <= 0) notFound();

  const a = await getActivity(activityId);
  if (!a) notFound();

  return (
    <>
      <h1>Edit update</h1>
      <ActivityForm initial={a} />
    </>
  );
}
