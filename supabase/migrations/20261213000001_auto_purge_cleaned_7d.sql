-- Automatically remove cleared ('cleaned') reports and their photos after 7 days (1 week)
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
