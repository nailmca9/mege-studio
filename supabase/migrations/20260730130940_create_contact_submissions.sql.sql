/*
# Create contact_submissions table (single-tenant, no auth)

## Purpose
Stores inbound messages submitted from the MEGE Studio website contact form.
There is no sign-in flow on this marketing site, so the table is single-tenant:
any visitor may insert their own inquiry, and only the studio (server side /
service role) reads or manages them later.

1. New Tables
- `contact_submissions`
  - `id` (uuid, primary key, default gen_random_uuid())
  - `name`  (text, not null) — sender's full name
  - `email` (text, not null) — sender's email address
  - `phone` (text)            — optional phone number
  - `company` (text)          — optional company / clinic name
  - `service` (text)          — which service they are interested in
  - `budget`  (text)          — optional budget range
  - `message` (text, not null) — the inquiry body
  - `status`  (text, not null default 'new') — workflow status: new/read/replied/archived
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `contact_submissions`.
- INSERT: allow anon + authenticated to submit a new inquiry (WITH CHECK true).
- SELECT / UPDATE / DELETE: restricted to `authenticated` only with no ownership
  predicate intentionally — this is a shared inbox table for studio staff who sign
  in via Supabase auth in a separate admin surface. For the public website itself
  (anon key, no login) only INSERT is exposed, which is exactly what we want.

3. Notes
- A CHECK constraint keeps `status` within the allowed workflow values.
- An index on `created_at` supports reverse-chronological listing for the admin view.
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  company text,
  service text,
  budget text,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied', 'archived')),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at
  ON contact_submissions (created_at DESC);

DROP POLICY IF EXISTS "anon_insert_inquiry" ON contact_submissions;
CREATE POLICY "anon_insert_inquiry"
  ON contact_submissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "staff_select_inquiries" ON contact_submissions;
CREATE POLICY "staff_select_inquiries"
  ON contact_submissions FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "staff_update_inquiries" ON contact_submissions;
CREATE POLICY "staff_update_inquiries"
  ON contact_submissions FOR UPDATE
  TO authenticated
  USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "staff_delete_inquiries" ON contact_submissions;
CREATE POLICY "staff_delete_inquiries"
  ON contact_submissions FOR DELETE
  TO authenticated
  USING (true);
