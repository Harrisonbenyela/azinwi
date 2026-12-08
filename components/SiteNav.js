import Link from 'next/link';
import { getSettings } from '@/lib/data';

export default async function SiteNav() {
  const s = await getSettings();
  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link href="/" className="brand">{s.full_name}</Link>
        <nav className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/#about">About</Link>
          <Link href="/#expertise">Expertise</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/research">Research &amp; Publications</Link>
          <Link href="/#book">Book</Link>
          <Link href="/#media">Media</Link>
          <Link href="/#contact" className="btn btn-sm">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
