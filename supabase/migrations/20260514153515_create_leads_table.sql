
/*
  # Create leads table for WoodModern quote requests

  1. New Tables
    - `leads`
      - `id` (uuid, primary key)
      - `name` (text, requester full name)
      - `phone` (text, WhatsApp phone number)
      - `environment` (text, type of environment: kitchen, bedroom, bathroom, etc.)
      - `description` (text, project description)
      - `created_at` (timestamptz, submission timestamp)

  2. Security
    - Enable RLS on `leads` table
    - Add policy for anonymous users to insert (public form submission)
    - Add policy for authenticated users to read all leads (admin access)
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  environment text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a lead"
  ON leads FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all leads"
  ON leads FOR SELECT
  TO authenticated
  USING (true);
