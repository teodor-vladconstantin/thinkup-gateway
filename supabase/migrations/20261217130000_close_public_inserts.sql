-- Apply ONLY after the frontend that uses the submit-form function is live.
DROP POLICY IF EXISTS "Anyone can submit message" ON public.messages;
DROP POLICY IF EXISTS "Anyone can apply to published campaigns" ON public.recruitment_applications;
DROP POLICY IF EXISTS "Anyone can submit application" ON public.applications;

-- Uploads need an application that already passed Turnstile. SECURITY DEFINER because
-- visitors cannot read recruitment_applications.
CREATE OR REPLACE FUNCTION public.recruitment_application_exists(app_id TEXT, campaign TEXT)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.recruitment_applications
    WHERE id::text = app_id AND campaign_id::text = campaign
  );
$$;

DROP POLICY IF EXISTS "Applicants can upload to published campaigns" ON storage.objects;
CREATE POLICY "Applicants can upload to published campaigns" ON storage.objects
  FOR INSERT
  WITH CHECK (
    bucket_id = 'recruitment-uploads'
    AND public.recruitment_application_exists((storage.foldername(name))[2], (storage.foldername(name))[1])
  );
