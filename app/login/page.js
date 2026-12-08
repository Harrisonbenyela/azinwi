import LoginForm from '@/components/LoginForm';
export const metadata = { title: 'Admin login' };
 
export default async function Login({ searchParams }) {
  const params = await searchParams;
  const nextPath = params?.next || '/admin';

  // Pass nextPath to your login form component
  return <LoginForm next={nextPath} /> ;
}