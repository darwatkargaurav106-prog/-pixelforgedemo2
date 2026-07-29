/*
# Create enquiries table (single-tenant, no auth)

1. New Tables
- `enquiries`
  - `id` (uuid, primary key)
  - `name` (text, not null) — contact name
  - `company` (text) — company / plant name
  - `phone` (text, not null) — phone number
  - `email` (text) — optional email
  - `area` (text, not null) — industrial area
  - `service` (text, not null) — service required
  - `brand` (text) — compressor brand
  - `model` (text) — compressor model
  - `fault` (text) — fault or requirement description
  - `urgency` (text, not null) — urgency level
  - `reference` (text) — optional reference link
  - `callback` (text) — preferred callback time
  - `file_name` (text) — optional uploaded file name
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `enquiries`.
- Allow anon + authenticated INSERT only (public enquiry form, no sign-in).
- No SELECT/UPDATE/DELETE from the anon client — enquiries are private to the business owner.
*/

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  company text,
  phone text NOT NULL,
  email text,
  area text NOT NULL,
  service text NOT NULL,
  brand text,
  model text,
  fault text,
  urgency text NOT NULL,
  reference text,
  callback text,
  file_name text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

-- Allow the public enquiry form (anon key) to insert new enquiries.
DROP POLICY IF EXISTS "anon_insert_enquiries" ON enquiries;
CREATE POLICY "anon_insert_enquiries" ON enquiries FOR INSERT
  TO anon, authenticated WITH CHECK (true);

-- No SELECT/UPDATE/DELETE policies: enquiries are only readable via the
-- service role key (used server-side), never from the anon client.
