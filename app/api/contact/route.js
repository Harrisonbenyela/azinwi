import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { clean, isEmail } from '@/lib/validate';

// Public contact form. A hidden "website" field catches simple spam bots.
export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  if (clean(b.website, 100)) return NextResponse.json({ ok: true }); // bot: pretend success
  const name = clean(b.name, 120);
  const email = clean(b.email, 200).toLowerCase();
  const phone = clean(b.phone, 40);
  const org = clean(b.organisation, 200);
  const body = (org ? `Organisation: ${org}\n\n` : '') + clean(b.message, 4000);
  if (name.length < 2) return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
  if (!email && !phone) return NextResponse.json({ error: 'Please give an email or phone number so he can reply.' }, { status: 400 });
  if (email && !isEmail(email)) return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  if (clean(b.message, 4000).length < 5) return NextResponse.json({ error: 'Please write your message.' }, { status: 400 });
  try {
    await query(`INSERT INTO messages (name,email,phone,subject,body) VALUES ($1,$2,$3,$4,$5)`,
      [name, email || null, phone || null, clean(b.subject, 200) || null, body]);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Could not send your message. Please try again.' }, { status: 500 });
  }
}
