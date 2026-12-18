-- Data retention: matches the privacy policy (messages and applications are kept
-- ~12 months, accepted applicants stay for the duration of their participation).
-- Rows are purged here; uploaded files cannot be deleted from SQL (Supabase blocks direct
-- deletes on storage.objects), so their paths go to a queue that the
-- `purge-storage-queue` edge function drains.

CREATE TABLE IF NOT EXISTS public.storage_deletion_queue (
  path TEXT PRIMARY KEY,
  queued_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- RLS on, no policies: only the service role / SECURITY DEFINER code touches it.
ALTER TABLE public.storage_deletion_queue ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.purge_expired_personal_data()
RETURNS TABLE (messages_deleted INT, applications_deleted INT, files_queued INT)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  m INT; a INT; f INT;
BEGIN
  -- Contact messages: 12 months after receipt.
  DELETE FROM public.messages WHERE created_at < now() - interval '12 months';
  GET DIAGNOSTICS m = ROW_COUNT;

  -- Recruitment applications: 12 months after the campaign closed (or after submission if it has no
  -- closing date). Accepted applicants are kept.
  CREATE TEMP TABLE _expired ON COMMIT DROP AS
    SELECT ra.id
    FROM public.recruitment_applications ra
    JOIN public.recruitment_campaigns c ON c.id = ra.campaign_id
    WHERE ra.status <> 'accepted'
      AND COALESCE(c.closes_at, ra.submitted_at) < now() - interval '12 months';

  INSERT INTO public.storage_deletion_queue (path)
    SELECT DISTINCT ans.file_path
    FROM public.recruitment_application_answers ans
    WHERE ans.application_id IN (SELECT id FROM _expired) AND ans.file_path IS NOT NULL
  ON CONFLICT DO NOTHING;
  GET DIAGNOSTICS f = ROW_COUNT;

  DELETE FROM public.recruitment_applications WHERE id IN (SELECT id FROM _expired);
  GET DIAGNOSTICS a = ROW_COUNT;

  RETURN QUERY SELECT m, a, f;
END;
$$;

REVOKE ALL ON FUNCTION public.purge_expired_personal_data() FROM PUBLIC, anon, authenticated;

CREATE EXTENSION IF NOT EXISTS pg_cron WITH SCHEMA pg_catalog;
SELECT cron.schedule('purge-expired-personal-data', '0 3 * * *', $$SELECT public.purge_expired_personal_data()$$);
