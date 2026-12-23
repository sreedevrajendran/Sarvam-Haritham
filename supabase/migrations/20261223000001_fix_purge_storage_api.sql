-- Fix: Supabase blocks direct SQL `DELETE FROM storage.objects` (42501).
-- Instead, archive & delete waste_reports rows in SQL and return `photo_paths`
-- so callers (GitHub Actions / Admin Dashboard) can delete them via the Storage API.

CREATE OR REPLACE FUNCTION public.purge_old_cleaned_reports()
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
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

  -- 2. Collect photo paths before deleting rows (deleted via Storage API by caller)
  SELECT ARRAY_AGG(photo_path)
  INTO v_photo_paths
  FROM public.waste_reports
  WHERE status = 'cleaned'
    AND COALESCE(cleaned_at, created_at) < NOW() - INTERVAL '7 days'
    AND photo_path IS NOT NULL;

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
    'photo_paths', COALESCE(to_jsonb(v_photo_paths), '[]'::jsonb),
    'purged_at', NOW()
  );
END;
$$;

GRANT EXECUTE ON FUNCTION public.purge_old_cleaned_reports() TO anon, authenticated, service_role;
