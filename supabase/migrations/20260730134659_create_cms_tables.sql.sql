/*
# Create CMS content tables + media storage bucket

## Purpose
Backs the MEGE Studio admin dashboard and the live public website. The public
site reads all marketing content (services, portfolio, pricing, testimonials,
FAQs, site settings) from these tables; the authenticated admin writes to them.
Contact submissions already existed and are reused as-is.

## 1. New Tables

- `services`
  - id (uuid pk), icon (text, lucide icon name), sort_order (int),
  - title_en, title_ar, description_en, description_ar (text),
  - created_at, updated_at (timestamptz)

- `portfolio_projects`
  - id (uuid pk), category (text, CHECK in allowed set),
  - image_url (text, nullable), project_url (text, nullable), sort_order (int),
  - title_en, title_ar, description_en, description_ar (text),
  - created_at (timestamptz)

- `pricing_plans`
  - id (uuid pk), name_en, name_ar, tagline_en, tagline_ar (text),
  - price_monthly (numeric, nullable), price_yearly (numeric, nullable),
  - currency (text, default 'USD'),
  - features_en, features_ar (jsonb arrays of feature strings),
  - featured (bool, default false), cta_en, cta_ar (text),
  - sort_order (int), created_at (timestamptz)

- `testimonials`
  - id (uuid pk), client_name, client_name_ar, company, role, role_ar (text),
  - star_rating (int, 1-5), review_text_en, review_text_ar (text),
  - avatar_url (text, nullable), sort_order (int), created_at (timestamptz)

- `faqs`
  - id (uuid pk), question_en, question_ar, answer_en, answer_ar (text),
  - sort_order (int), created_at (timestamptz)

- `site_settings` (singleton, id locked to 1)
  - id (int pk, CHECK id = 1), logo_url, phone, whatsapp, email (text),
  - address_en, address_ar, google_maps_embed (text),
  - working_hours_en, working_hours_ar (text),
  - social_twitter, social_linkedin, social_instagram, social_github (text),
  - updated_at (timestamptz)

## 2. Storage
- Create public bucket `media` for portfolio images, testimonial avatars, logo.
- RLS on storage.objects: public SELECT; authenticated INSERT/UPDATE/DELETE
  scoped to bucket_id = 'media'.

## 3. Security (RLS)
- All content tables: SELECT TO anon, authenticated (public read for the live
  site via the anon key). INSERT/UPDATE/DELETE TO authenticated only (admin).
- site_settings: same pattern; the single row is public-read.
- contact_submissions is unchanged (already has anon INSERT + authenticated
  SELECT/UPDATE/DELETE).

## 4. Notes
- CHECK constraints keep portfolio categories and testimonial ratings valid.
- updated_at is set by the admin update queries (no trigger needed).
- All statements idempotent (IF NOT EXISTS / drop policy before create).
*/

-- ---------- services ----------
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  icon text NOT NULL DEFAULT 'Sparkles',
  sort_order int NOT NULL DEFAULT 0,
  title_en text NOT NULL,
  title_ar text NOT NULL,
  description_en text NOT NULL,
  description_ar text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
CREATE INDEX IF NOT EXISTS idx_services_sort ON services (sort_order);

DROP POLICY IF EXISTS "public_read_services" ON services;
CREATE POLICY "public_read_services" ON services FOR SELECT
  TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_services" ON services;
CREATE POLICY "auth_insert_services" ON services FOR INSERT
  TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_services" ON services;
CREATE POLICY "auth_update_services" ON services FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_services" ON services;
CREATE POLICY "auth_delete_services" ON services FOR DELETE
  TO authenticated USING (true);

-- ---------- portfolio_projects ----------
CREATE TABLE IF NOT EXISTS portfolio_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL CHECK (category IN ('healthcare','clinics','corporate','restaurants','landing')),
  image_url text,
  project_url text,
  sort_order int NOT NULL DEFAULT 0,
  title_en text NOT NULL,
  title_ar text NOT NULL,
  description_en text NOT NULL,
  description_ar text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE portfolio_projects ENABLE ROW LEVEL SECURITY;
CREATE INDEX IF NOT EXISTS idx_portfolio_sort ON portfolio_projects (sort_order);

DROP POLICY IF EXISTS "public_read_portfolio" ON portfolio_projects;
CREATE POLICY "public_read_portfolio" ON portfolio_projects FOR SELECT
  TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_portfolio" ON portfolio_projects;
CREATE POLICY "auth_insert_portfolio" ON portfolio_projects FOR INSERT
  TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_portfolio" ON portfolio_projects;
CREATE POLICY "auth_update_portfolio" ON portfolio_projects FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_portfolio" ON portfolio_projects;
CREATE POLICY "auth_delete_portfolio" ON portfolio_projects FOR DELETE
  TO authenticated USING (true);

-- ---------- pricing_plans ----------
CREATE TABLE IF NOT EXISTS pricing_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name_en text NOT NULL,
  name_ar text NOT NULL,
  tagline_en text NOT NULL,
  tagline_ar text NOT NULL,
  price_monthly numeric,
  price_yearly numeric,
  currency text NOT NULL DEFAULT 'USD',
  features_en jsonb NOT NULL DEFAULT '[]'::jsonb,
  features_ar jsonb NOT NULL DEFAULT '[]'::jsonb,
  featured boolean NOT NULL DEFAULT false,
  cta_en text NOT NULL DEFAULT 'Get Started',
  cta_ar text NOT NULL DEFAULT 'ابدأ الآن',
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE pricing_plans ENABLE ROW LEVEL SECURITY;
CREATE INDEX IF NOT EXISTS idx_pricing_sort ON pricing_plans (sort_order);

DROP POLICY IF EXISTS "public_read_pricing" ON pricing_plans;
CREATE POLICY "public_read_pricing" ON pricing_plans FOR SELECT
  TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_pricing" ON pricing_plans;
CREATE POLICY "auth_insert_pricing" ON pricing_plans FOR INSERT
  TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_pricing" ON pricing_plans;
CREATE POLICY "auth_update_pricing" ON pricing_plans FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_pricing" ON pricing_plans;
CREATE POLICY "auth_delete_pricing" ON pricing_plans FOR DELETE
  TO authenticated USING (true);

-- ---------- testimonials ----------
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name text NOT NULL,
  client_name_ar text NOT NULL,
  company text NOT NULL,
  role text NOT NULL,
  role_ar text NOT NULL,
  star_rating int NOT NULL DEFAULT 5 CHECK (star_rating BETWEEN 1 AND 5),
  review_text_en text NOT NULL,
  review_text_ar text NOT NULL,
  avatar_url text,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
CREATE INDEX IF NOT EXISTS idx_testimonials_sort ON testimonials (sort_order);

DROP POLICY IF EXISTS "public_read_testimonials" ON testimonials;
CREATE POLICY "public_read_testimonials" ON testimonials FOR SELECT
  TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_testimonials" ON testimonials;
CREATE POLICY "auth_insert_testimonials" ON testimonials FOR INSERT
  TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_testimonials" ON testimonials;
CREATE POLICY "auth_update_testimonials" ON testimonials FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_testimonials" ON testimonials;
CREATE POLICY "auth_delete_testimonials" ON testimonials FOR DELETE
  TO authenticated USING (true);

-- ---------- faqs ----------
CREATE TABLE IF NOT EXISTS faqs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question_en text NOT NULL,
  question_ar text NOT NULL,
  answer_en text NOT NULL,
  answer_ar text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;
CREATE INDEX IF NOT EXISTS idx_faqs_sort ON faqs (sort_order);

DROP POLICY IF EXISTS "public_read_faqs" ON faqs;
CREATE POLICY "public_read_faqs" ON faqs FOR SELECT
  TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_faqs" ON faqs;
CREATE POLICY "auth_insert_faqs" ON faqs FOR INSERT
  TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_faqs" ON faqs;
CREATE POLICY "auth_update_faqs" ON faqs FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_faqs" ON faqs;
CREATE POLICY "auth_delete_faqs" ON faqs FOR DELETE
  TO authenticated USING (true);

-- ---------- site_settings (singleton) ----------
CREATE TABLE IF NOT EXISTS site_settings (
  id int PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  logo_url text,
  phone text,
  whatsapp text,
  email text,
  address_en text,
  address_ar text,
  google_maps_embed text,
  working_hours_en text,
  working_hours_ar text,
  social_twitter text,
  social_linkedin text,
  social_instagram text,
  social_github text,
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_settings" ON site_settings;
CREATE POLICY "public_read_settings" ON site_settings FOR SELECT
  TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_settings" ON site_settings;
CREATE POLICY "auth_insert_settings" ON site_settings FOR INSERT
  TO authenticated WITH CHECK (id = 1);
DROP POLICY IF EXISTS "auth_update_settings" ON site_settings;
CREATE POLICY "auth_update_settings" ON site_settings FOR UPDATE
  TO authenticated USING (id = 1) WITH CHECK (id = 1);
DROP POLICY IF EXISTS "auth_delete_settings" ON site_settings;
CREATE POLICY "auth_delete_settings" ON site_settings FOR DELETE
  TO authenticated USING (id = 1);

-- ---------- storage bucket: media ----------
INSERT INTO storage.buckets (id, name, public)
VALUES ('media', 'media', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public_read_media" ON storage.objects;
CREATE POLICY "public_read_media" ON storage.objects FOR SELECT
  TO anon, authenticated USING (bucket_id = 'media');

DROP POLICY IF EXISTS "auth_insert_media" ON storage.objects;
CREATE POLICY "auth_insert_media" ON storage.objects FOR INSERT
  TO authenticated WITH CHECK (bucket_id = 'media');

DROP POLICY IF EXISTS "auth_update_media" ON storage.objects;
CREATE POLICY "auth_update_media" ON storage.objects FOR UPDATE
  TO authenticated USING (bucket_id = 'media') WITH CHECK (bucket_id = 'media');

DROP POLICY IF EXISTS "auth_delete_media" ON storage.objects;
CREATE POLICY "auth_delete_media" ON storage.objects FOR DELETE
  TO authenticated USING (bucket_id = 'media');
