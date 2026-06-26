
-- Table for AI-generated articles (published daily)
CREATE TABLE public.generated_articles (
  id text PRIMARY KEY,
  title text NOT NULL,
  excerpt text NOT NULL,
  category text NOT NULL,
  category_slug text NOT NULL,
  content text NOT NULL,
  read_time text NOT NULL DEFAULT '6 min read',
  date_label text NOT NULL,
  featured boolean NOT NULL DEFAULT false,
  trending boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.generated_articles TO anon, authenticated;
GRANT ALL ON public.generated_articles TO service_role;

ALTER TABLE public.generated_articles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Articles are viewable by everyone"
  ON public.generated_articles FOR SELECT
  USING (true);

CREATE TRIGGER update_generated_articles_updated_at
  BEFORE UPDATE ON public.generated_articles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Enable pg_cron + pg_net for scheduled invocation
CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE EXTENSION IF NOT EXISTS pg_net;
