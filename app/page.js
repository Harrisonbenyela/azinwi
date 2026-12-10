import Link from 'next/link';
import { getSettings, listEntries, listStats, listPillars, listActivities } from '@/lib/data';
import { initials, paragraphs, lines, pipeLines, mediaUrl, safeUrl } from '@/lib/format';
import { CONTACT_TOPICS } from '@/lib/constants';
import ContactForm from '@/components/ContactForm';

export const dynamic = 'force-dynamic';

const Bullets = ({ text }) => {
  const l = lines(text || '');
  if (l.length === 0) return null;
  if (l.length === 1) return <p className="item-text">{l[0]}</p>;
  return <ul className="bullets">{l.map((x, i) => <li key={i}>{x}</li>)}</ul>;
};
const Meta = ({ e }) => {
  const m = [e.organization, e.location].filter(Boolean).join(' · ');
  return (<>{m && <div className="item-org">{m}</div>}</>);
};
const Ext = ({ href, children }) => (safeUrl(href) ? <a href={href} target="_blank" rel="noopener noreferrer">{children}</a> : null);

export default async function Home({ searchParams }) {
  const [s, resolvedSearchParams] = await Promise.all([getSettings(), searchParams]);
  let entries = [], stats = [], pillars = [], news = [], dbError = false;
  try {
    [entries, stats, pillars, news] = await Promise.all([listEntries(), listStats(), listPillars(), listActivities({ limit: 3 })]);
  } catch (e) { console.error(e); dbError = true; }

  const by = (sec) => entries.filter((e) => e.section === sec);
  const experience = by('experience'), academic = by('academic'), education = by('education');
  const credentials = by('credential'), publications = by('publication'), media = by('media');
  const booklinks = by('booklink'), affiliations = by('affiliation');
  const credGroups = [...new Set(credentials.map((c) => c.group_name || 'Credentials'))];
  const heroStats = stats.filter((x) => x.in_hero);
  const topic = typeof resolvedSearchParams?.topic === 'string' ? resolvedSearchParams.topic : '';
  const phone = (s.contact_phone || '').trim();
  const links = [['LinkedIn', s.linkedin], ['ORCID', s.orcid], ['ResearchGate', s.researchgate], ['Academia.edu', s.academia], ['GoogleScholar.com', s.Google_Scholar]].filter(([, u]) => safeUrl(u));
  const cta = (v, label) => <Link key={v} href={`/?topic=${v}#contact`} className="btn btn-ghost">{label}</Link>;

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <p className="eyebrow">{s.eyebrow}</p>
            <h1>{s.full_name}{s.credentials && <span className="creds">, {s.credentials}</span>}</h1>
            <p className="headline">{s.headline}</p>
            <p className="lead">{s.tagline}</p>
            <ul className="brand-lines">{lines(s.brand_lines).map((l, i) => <li key={i}>{l}</li>)}</ul>
            <div className="hero-actions">
              <Link href="/?topic=assignment#contact" className="btn btn-accent">Discuss an assignment</Link>
              <Link href="/?topic=cv#contact" className="btn btn-light">Request a recruiter CV</Link>
            </div>
            <p className="availability">{s.availability}</p>
          </div>
          <div className="hero-portrait">
            {s.portrait_media_id ? <img src={mediaUrl(s.portrait_media_id)} alt={s.full_name} /> : <div className="monogram">{initials(s.full_name)}</div>}
          </div>
        </div>
        {heroStats.length > 0 && (
          <div className="container hero-stats">
            {heroStats.map((x) => <div key={x.id}><strong>{x.value}</strong><span>{x.label}</span></div>)}
          </div>
        )}
        <div className="container tags">
          {lines(s.expertise_areas).map((t, i) => <span key={i} className="chip chip-light">{t}</span>)}
        </div>
      </section>

      {dbError && <div className="container section"><p className="note">The database is not connected yet. Add your Neon <code>DATABASE_URL</code> and run <code>npm run db:setup</code>.</p></div>}

      {/* ---------- About ---------- */}
      <section id="about" className="container section">
        <h2 className="sec-title"><small>01</small>About me</h2>
        <div className={`about-grid ${s.about_media_id ? '' : 'single'}`}>
          <div className="prose">{paragraphs(s.about_text).map((p, i) => <p key={i}>{p}</p>)}</div>
          {s.about_media_id && <img className="about-photo" src={mediaUrl(s.about_media_id)} alt="" loading="lazy" />}
        </div>
      </section>

      {/* ---------- Impact ---------- */}
      {stats.length > 0 && (
        <section id="impact" className="band section">
          <div className="container">
            <h2 className="sec-title"><small>02</small>Impact at a glance</h2>
            <div className="stat-grid">
              {stats.map((x) => <div key={x.id} className="stat"><strong>{x.value}</strong><span>{x.label}</span></div>)}
            </div>
            {s.impact_note && <p className="fine">{s.impact_note}</p>}
          </div>
        </section>
      )}

      {/* ---------- Expertise ---------- */}
      {pillars.length > 0 && (
        <section id="expertise" className="container section">
          <h2 className="sec-title"><small>03</small>Five professional pillars</h2>
          <div className="grid pillars">
            {pillars.map((p, i) => (
              <div key={p.id} className="card pillar"><span className="pillar-no">{String(i + 1).padStart(2, '0')}</span><h3>{p.title}</h3><p>{p.description}</p></div>
            ))}
          </div>
        </section>
      )}

      {/* ---------- Work with me ---------- */}
      <section id="work" className="band section">
        <div className="container narrow-wide">
          <h2 className="sec-title"><small>04</small>Work with me</h2>
          <div className="prose center">
            {paragraphs(s.work_text).map((p, i) => <p key={i}>{p}</p>)}
            {s.work_partners && <p><strong>Potential partners:</strong> {s.work_partners}</p>}
          </div>
          <div className="cta-row">{CONTACT_TOPICS.filter((t) => t.value !== 'other').map((t) => cta(t.value, t.label))}</div>
        </div>
      </section>

      {/* ---------- Experience ---------- */}
      <section id="experience" className="container section">
        <h2 className="sec-title"><small>05</small>Professional experience</h2>
        {experience.length === 0 ? <p className="note">No experience entries yet.</p> : (
          <div className="timeline">
            {experience.map((e) => (
              <article key={e.id} className="t-item">
                <div className="t-period">{e.period}</div>
                <div className="t-body">
                  <h3>{e.title}</h3><Meta e={e} /><Bullets text={e.description} />
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {academic.length > 0 && (
        <section id="academic" className="band section">
          <div className="container">
            <h2 className="sec-title"><small>06</small>Academic and editorial appointments</h2>
            <div className="grid">
              {academic.map((e) => (
                <div key={e.id} className="card"><h3>{e.title}</h3><Meta e={e} />{e.period && <div className="item-period">{e.period}</div>}<Bullets text={e.description} /></div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Education & credentials ---------- */}
      <section id="education" className="container section">
        <h2 className="sec-title"><small>07</small>Education</h2>
        <div className="grid">
          {education.map((e) => (
            <div key={e.id} className="card"><h3>{e.title}</h3><Meta e={e} />{e.period && <div className="item-period">{e.period}</div>}<Bullets text={e.description} /></div>
          ))}
        </div>
      </section>

      {credentials.length > 0 && (
        <section id="credentials" className="band section">
          <div className="container">
            <h2 className="sec-title"><small>08</small>Professional credentials and training</h2>
            <div className="grid">
              {credGroups.map((g) => (
                <div key={g} className="card">
                  <h3>{g}</h3>
                  <ul className="cred-list">
                    {credentials.filter((c) => (c.group_name || 'Credentials') === g).map((c) => (
                      <li key={c.id}><strong>{c.title}</strong>{(c.organization || c.period) && <span>{[c.organization, c.period].filter(Boolean).join(' · ')}</span>}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="frameworks" className="container section">
        <h2 className="sec-title"><small>09</small>Frameworks and standards applied</h2>
        <div className="grid">
          {pipeLines(s.frameworks_text).map((g, i) => (
            <div key={i} className="card"><h3>{g.head}</h3><div className="chips">{g.items.map((x, j) => <span key={j} className="chip">{x}</span>)}</div></div>
          ))}
        </div>
      </section>

      {/* ---------- Research ---------- */}
      <section id="research" className="band section">
        <div className="container narrow-wide">
          <h2 className="sec-title"><small>10</small>Research and publications</h2>
          {s.research_interests && <p className="center-text"><strong>Research interests:</strong> {s.research_interests}</p>}
          {publications.length > 0 && (
            <ol className="bib">
              {publications.slice(0, 5).map((p) => (
                <li key={p.id}><span className="bib-year">{p.period}</span>
                  <div><strong>{p.title}</strong><div className="bib-meta">{[p.description, p.organization].filter(Boolean).join(' · ')}</div><Ext href={p.link_url}>View publication ↗</Ext></div></li>
              ))}
            </ol>
          )}
          <p style={{ textAlign: 'center' }}><Link href="/research" className="btn">Browse all {publications.length} publications →</Link></p>
        </div>
      </section>

      {/* ---------- Book ---------- */}
      <section id="book" className="container section">
        <h2 className="sec-title"><small>11</small>The book</h2>
        <div className="book-grid">
          {s.book_media_id && <img className="book-photo" src={mediaUrl(s.book_media_id)} alt={s.book_title} loading="lazy" />}
          <div>
            <h3 className="book-title">{s.book_title}</h3>
            <p className="book-sub">{s.book_subtitle}</p>
            <p className="fine-dark">{s.book_citation}</p>
            {paragraphs(s.book_text).map((p, i) => <p key={i}>{p}</p>)}
            <div className="cta-row left">
              {safeUrl(s.book_link) && <a className="btn" href={s.book_link} target="_blank" rel="noopener noreferrer">View the book ↗</a>}
            </div>
            {booklinks.length > 0 && (
              <div className="quick">
                <h4>Quick links for the book launch</h4>
                <ul>{booklinks.map((b) => <li key={b.id}><Ext href={b.link_url}>{b.title} ↗</Ext></li>)}</ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---------- Media ---------- */}
      <section id="media" className="band section">
        <div className="container">
          <h2 className="sec-title"><small>12</small>Media and public engagement</h2>
          {media.length > 0 && <div className="grid">{media.map((m) => (
            <a key={m.id} href={safeUrl(m.link_url) || undefined} target="_blank" rel="noopener noreferrer" className="card media-card"><h3>{m.title}</h3>{m.organization && <p>{m.organization}</p>}<span>Read ↗</span></a>
          ))}</div>}
          {news.length > 0 && (
            <>
              <h3 className="sub-title">Latest updates</h3>
              <div className="grid">
                {news.map((a) => (
                  <Link key={a.id} href={`/updates/${a.id}`} className="card act-card">
                    {a.cover_media_id && <img src={mediaUrl(a.cover_media_id)} alt="" loading="lazy" />}
                    <div className="act-body"><span className="date">{a.date_label}</span><h3>{a.title}</h3>{a.summary && <p>{a.summary}</p>}</div>
                  </Link>
                ))}
              </div>
              <p style={{ textAlign: 'center', marginTop: '1rem' }}><Link href="/updates">All updates →</Link></p>
            </>
          )}
        </div>
      </section>

      {/* ---------- Assignments ---------- */}
      <section id="assignments" className="container section">
        <h2 className="sec-title"><small>13</small>International travel/assignments</h2>
        <p className="center-text">{s.assignments_intro}</p>
        <div className="grid">
          {pipeLines(s.assignments_text).map((g, i) => (
            <div key={i} className="card"><h3>{g.head}</h3><div className="chips">{g.items.map((x, j) => <span key={j} className="chip">{x}</span>)}</div></div>
          ))}
        </div>
        {s.assignments_partners && <p className="center-text" style={{ marginTop: '1.2rem' }}><strong>Beneficiaries and partners:</strong> {s.assignments_partners}</p>}
      </section>

      {/* ---------- Languages, digital, affiliations ---------- */}
      <section id="skills" className="band section">
        <div className="container">
          <h2 className="sec-title"><small>14</small>Languages, digital competencies and affiliations</h2>
          <div className="grid">
            <div className="card"><h3>Languages</h3><ul className="cred-list">{pipeLines(s.languages_text).map((g, i) => <li key={i}><strong>{g.head}</strong><span>{g.items.join('; ')}</span></li>)}</ul></div>
            {pipeLines(s.digital_text).map((g, i) => (
              <div key={i} className="card"><h3>{g.head}</h3><div className="chips">{g.items.map((x, j) => <span key={j} className="chip">{x}</span>)}</div></div>
            ))}
            {affiliations.length > 0 && (
              <div className="card"><h3>Professional affiliations</h3><ul className="cred-list">{affiliations.map((a) => <li key={a.id}><strong>{a.title}</strong>{a.organization && <span>{a.organization}</span>}</li>)}</ul></div>
            )}
          </div>
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section id="contact" className="container section">
        <h2 className="sec-title"><small>15</small>Contact and professional enquiries</h2>
        <div className="about-grid">
          <div className="prose">
            <p>{s.availability}</p>
            <ul className="contact-list">
              {s.contact_location && <li>📍 {s.contact_location}</li>}
              {s.contact_email && <li>✉️ <a href={`mailto:${s.contact_email}`}>{s.contact_email}</a></li>}
              {phone && <li>📞 <a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a></li>}
            </ul>
            {s.contact_note && <p className="fine-dark">{s.contact_note}</p>}
            {links.length > 0 && <div className="link-row">{links.map(([name, u]) => <a key={name} className="btn btn-sm btn-ghost" href={u} target="_blank" rel="noopener noreferrer">{name} ↗</a>)}</div>}
          </div>
          <div className="card"><ContactForm defaultTopic={topic} /></div>
        </div>
      </section>
    </>
  );
}
