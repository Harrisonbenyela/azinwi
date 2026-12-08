# Dr AZINWI Terence Niba – Professional Portfolio Website

Next.js 14 (App Router) + Neon Postgres, hosted on Vercel. No other services needed.
Built from the Word brief "Dr_Azinwi_Website_Professional_Portfolio.docx" (navy / teal / warm-white design).

## What is on the site
**Public pages**
- **Home** – hero with portrait and headline figures, About, Impact at a glance, Five professional pillars, Work with me (with one-click enquiry buttons), Professional experience, Academic and editorial appointments, Education, Credentials, Frameworks and standards, Research and publications, The book, Media, International assignments, Languages / digital competencies / affiliations, and Contact.
- **Research & Publications** (`/research`) – searchable bibliography of all publications.
- **Updates** (`/updates`) – news items you post. **Gallery** (`/gallery`) – photos with a click-to-enlarge viewer.

**Admin section** (log in at `/login`, link in the site footer)
| Admin page | What you can change |
|---|---|
| Site text & photos | Every piece of home-page text (name, headline, biography, work-with-me text, frameworks, assignments, languages, contact details, links, SEO title and description) and three photos: portrait, biography photo, book photo |
| CV, publications & links | Add / edit / delete: experience, academic appointments, education, credentials, publications (with links), media coverage, book quick links, affiliations |
| Impact figures | The statistics, and which ones show at the very top |
| Expertise pillars | The five pillar cards |
| Updates | Post news with an optional cover photo; hide or delete |
| Gallery | Upload, caption, reorder, delete photos |
| Messages | Enquiries from the contact form (the reason chosen, e.g. "Request a recruiter CV", is shown) |
| Change password | |

## 1. Create the Neon database
1. Sign in at https://neon.tech and create a project (e.g. `azinwi-portfolio`).
2. Copy the **connection string** (Dashboard > Connection details), e.g. `postgresql://user:pass@ep-xxxx.neon.tech/neondb?sslmode=require`.

## 2. Run it on your computer
Requires Node 20 or newer.
```bash
npm install
cp .env.example .env.local     # then edit .env.local
```
Fill in `.env.local`: `DATABASE_URL` (Neon string), `AUTH_SECRET` (long random string, e.g. `openssl rand -hex 32`), and `ADMIN_EMAIL` / `ADMIN_PASSWORD` / `ADMIN_NAME` for your admin login.
```bash
npm run db:setup     # creates tables, your admin account and loads all the starting content
npm run dev          # http://localhost:3000
```

## 3. Deploy on Vercel
1. Push this folder to a GitHub repository and import it at https://vercel.com/new.
2. Add `DATABASE_URL` and `AUTH_SECRET` under Project Settings > Environment Variables.
3. Deploy. Run `npm run db:setup` once from your computer against the same Neon database, then log in at `/login`.

## Starting content
`npm run db:setup` loads the content from the Word brief: 54 CV items (10 experience entries, 5 academic appointments, 4 degrees, 12 credentials, 10 publications, 2 media items, 5 book quick links, 6 affiliations), 10 impact figures, the five pillars, and three photos. It only fills sections that are still empty, so running it again never duplicates anything.

## Check before publishing (from the brief's own checklist)
- Preferred titles for the academic appointments (the CV lists "Senior Lecturer" at HIPTEX and HIPEP).
- Whether CAPMEH leadership is still current (shown as "Co-Founder & MHPSS Programme Manager, Jan 2015 – Jan 2023").
- Exact wording of the licence, and permission to publish the phone number (clear **Telephone** under *Site text & photos* to hide it).
- The reported figures and every external link.
- The UNDP role is shown as **former** (July 2024 – August 2026); no current UNDP employment or endorsement is implied. Add organisational logos only with permission.
- The "The Observer237" quick link is a `share.google` short link from the brief. Please open it and replace it with the article's direct address.

## Good to know
- Photos are stored inside the Neon database and shrunk in the browser before upload (max 1600 px). Videos are not hosted on the site; use YouTube and paste the link.
- Passwords are hashed (bcrypt); the admin session is a signed, httpOnly cookie valid for 7 days.
- The brief's section 15 ("Website designer handover – internal only") is deliberately **not** on the site.

## Project map
| Path | Purpose |
|---|---|
| `db/schema.sql` | Tables: admins, settings, media, entries, stats, pillars, activities, gallery_items, messages |
| `scripts/setup-db.mjs`, `scripts/seed-data.mjs` | Create tables and admin, load the starting content |
| `seed-assets/` | The three starting photos |
| `lib/constants.js` | Every editable text field and its default |
| `lib/content.js` | Configuration for the CV / stats / pillars editors |
| `app/` | Public pages and `/admin/*` pages |
| `app/api/` | Login, settings, content (CV, stats, pillars), updates, gallery, media, contact, messages |
