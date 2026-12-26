CREATE TABLE public.waitlist_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT waitlist_subscribers_email_format CHECK (
    char_length(email) <= 255
    AND email = lower(btrim(email))
    AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  )
);

CREATE UNIQUE INDEX waitlist_subscribers_email_key ON public.waitlist_subscribers (email);

GRANT INSERT ON public.waitlist_subscribers TO anon, authenticated;
GRANT ALL ON public.waitlist_subscribers TO service_role;

ALTER TABLE public.waitlist_subscribers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can join the waitlist"
  ON public.waitlist_subscribers
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(email) <= 255
    AND email = lower(btrim(email))
    AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  );