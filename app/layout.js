import './globals.css';
import Link from 'next/link';
import SiteNav from '@/components/SiteNav';
import { getSettings } from '@/lib/data';

export async function generateMetadata() {
  const s = await getSettings();
  return {
    title: { default: s.seo_title, template: `%s | ${s.full_name}` },
    description: s.seo_description,
    openGraph: { title: s.seo_title, description: s.seo_description, type: 'profile' },
  };
}

export default async function RootLayout({ children }) {
  const s = await getSettings();
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <SiteNav />
        <main>{children}</main>
        <footer className="footer">
          <div className="container">
            <strong>{s.full_name}</strong>{s.credentials ? `, ${s.credentials}` : ''} · {s.brand_lines.split('\n')[0]}
            <div className="small">© {new Date().getFullYear()} · <Link href="/updates">Updates</Link> · <Link href="/gallery">Gallery</Link> · <Link href="/login">Admin</Link></div>
          </div>
        </footer>
      </body>
    </html>
  );
}
