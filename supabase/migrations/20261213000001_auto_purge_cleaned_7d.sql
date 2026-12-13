-- Lightweight archive of cleared cases (>7 days) without photos to save storage
CREATE TABLE IF NOT EXISTS public.cleaned_reports_archive (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  original_report_id UUID,
  tracking_code TEXT NOT NULL,
  local_body_id UUID REFERENCES public.local_bodies(id) ON DELETE SET NULL,
  taluk_id UUID REFERENCES public.taluks(id) ON DELETE SET NULL,
  district_id UUID REFERENCES public.districts(id) ON DELETE SET NULL,
  location_name TEXT NOT NULL,
  reporter_user_id UUID,
  reported_at TIMESTAMPTZ NOT NULL,
  verified_ist_timestamp TEXT NOT NULL,
  cleaned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  archived_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_cleaned_archive_user ON public.cleaned_reports_archive (reporter_user_id);
CREATE INDEX IF NOT EXISTS idx_cleaned_archive_district ON public.cleaned_reports_archive (district_id);

ALTER TABLE public.cleaned_reports_archive ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read cleaned_reports_archive" ON public.cleaned_reports_archive
  FOR SELECT USING (TRUE);

-- Automatically archive lightweight summary and remove cleared ('cleaned') reports + photos after 7 days
CREATE OR REPLACE FUNCTION public.purge_old_cleaned_reports()
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, storage
AS $$
DECLARE
  v_deleted_count INTEGER := 0;
  v_photo_paths TEXT[];
BEGIN
  -- 1. Archive lightweight summary (location + reported date/time only, no photo)
  INSERT INTO public.cleaned_reports_archive (
    original_report_id,
    tracking_code,
    local_body_id,
    taluk_id,
    district_id,
    location_name,
    reporter_user_id,
    reported_at,
    verified_ist_timestamp,
    cleaned_at
  )
  SELECT
    wr.id,
    wr.tracking_code,
    wr.local_body_id,
    wr.taluk_id,
    wr.district_id,
    COALESCE(lb.name, wr.address_text, 'Kerala'),
    wr.reporter_user_id,
    wr.created_at,
    wr.verified_ist_timestamp,
    COALESCE(wr.cleaned_at, NOW())
  FROM public.waste_reports wr
  LEFT JOIN public.local_bodies lb ON lb.id = wr.local_body_id
  WHERE wr.status = 'cleaned'
    AND COALESCE(wr.cleaned_at, wr.created_at) < NOW() - INTERVAL '7 days';

  -- 2. Collect and delete photos from Storage
  SELECT ARRAY_AGG(photo_path)
  INTO v_photo_paths
  FROM public.waste_reports
  WHERE status = 'cleaned'
    AND COALESCE(cleaned_at, created_at) < NOW() - INTERVAL '7 days'
    AND photo_path IS NOT NULL;

  IF v_photo_paths IS NOT NULL AND array_length(v_photo_paths, 1) > 0 THEN
    DELETE FROM storage.objects
    WHERE bucket_id = 'waste-photos'
      AND name = ANY(v_photo_paths);
  END IF;

  -- 3. Delete purged rows from waste_reports
  WITH deleted AS (
    DELETE FROM public.waste_reports
    WHERE status = 'cleaned'
      AND COALESCE(cleaned_at, created_at) < NOW() - INTERVAL '7 days'
    RETURNING id
  )
  SELECT COUNT(*) INTO v_deleted_count FROM deleted;

  RETURN jsonb_build_object(
    'deleted_count', v_deleted_count,
    'purged_at', NOW()
  );
END;
$$;

GRANT EXECUTE ON FUNCTION public.purge_old_cleaned_reports() TO anon, authenticated, service_role;
