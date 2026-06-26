
select cron.schedule(
  'daily-article-publish',
  '0 9 * * *',
  $$
  select net.http_post(
    url := 'https://rbzgcynpgqdsntidgdae.supabase.co/functions/v1/daily-article',
    headers := '{"Content-Type":"application/json","apikey":"sb_publishable_cWVyeaZXIACZQOTfkoKjhQ_abCdLXHl"}'::jsonb,
    body := '{}'::jsonb
  );
  $$
);
