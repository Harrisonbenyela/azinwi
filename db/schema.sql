-- Portfolio database schema (PostgreSQL / Neon). Safe to run more than once.

CREATE TABLE IF NOT EXISTS admins (
  id            SERIAL PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Editable site text and image choices stored as key / value
CREATE TABLE IF NOT EXISTS settings (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT ''
);

-- Uploaded images live in the database so the site needs no extra storage service
CREATE TABLE IF NOT EXISTS media (
  id         SERIAL PRIMARY KEY,
  filename   TEXT,
  mime       TEXT NOT NULL,
  data       BYTEA NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- CV content: experience, academic appointments, education, credentials,
-- publications, media coverage, quick links and affiliations.
CREATE TABLE IF NOT EXISTS entries (
  id           SERIAL PRIMARY KEY,
  section      TEXT NOT NULL CHECK (section IN ('experience','academic','education','credential','publication','media','booklink','affiliation')),
  group_name   TEXT,
  title        TEXT NOT NULL,
  organization TEXT,
  location     TEXT,
  period       TEXT,
  description  TEXT,
  link_url     TEXT,
  sort_order   INTEGER NOT NULL DEFAULT 0,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_entries_section ON entries(section, sort_order);

-- Impact figures (e.g. "45+ country offices supported")
CREATE TABLE IF NOT EXISTS stats (
  id         SERIAL PRIMARY KEY,
  value      TEXT NOT NULL,
  label      TEXT NOT NULL,
  in_hero    BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- Expertise "pillars"
CREATE TABLE IF NOT EXISTS pillars (
  id          SERIAL PRIMARY KEY,
  title       TEXT NOT NULL,
  description TEXT,
  sort_order  INTEGER NOT NULL DEFAULT 0
);

-- News / updates
CREATE TABLE IF NOT EXISTS activities (
  id             SERIAL PRIMARY KEY,
  title          TEXT NOT NULL,
  summary        TEXT,
  body           TEXT,
  event_date     DATE NOT NULL DEFAULT CURRENT_DATE,
  cover_media_id INTEGER REFERENCES media(id) ON DELETE SET NULL,
  published      BOOLEAN NOT NULL DEFAULT TRUE,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS gallery_items (
  id         SERIAL PRIMARY KEY,
  media_id   INTEGER NOT NULL REFERENCES media(id) ON DELETE CASCADE,
  caption    TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Messages sent through the contact form
CREATE TABLE IF NOT EXISTS messages (
  id         SERIAL PRIMARY KEY,
  name       TEXT NOT NULL,
  email      TEXT,
  phone      TEXT,
  subject    TEXT,
  body       TEXT NOT NULL,
  is_read    BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
