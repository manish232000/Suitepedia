ALTER TABLE public.generated_articles
  ADD COLUMN IF NOT EXISTS primary_keyword text,
  ADD COLUMN IF NOT EXISTS faq_jsonld jsonb;