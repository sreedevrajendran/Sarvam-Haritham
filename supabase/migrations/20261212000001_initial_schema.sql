-- ============================================================================
-- Kerala Solid Waste Hotspot Tracker & AI Waste Segregator
-- Complete PostgreSQL + PostGIS Schema, RLS Policies, Storage & RPCs
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. Geographic Hierarchy: District -> Taluk -> Local Body (Panchayat/Municipality)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.districts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  name_ml TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  is_live BOOLEAN NOT NULL DEFAULT FALSE,
  early_access_requests INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.taluks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  district_id UUID NOT NULL REFERENCES public.districts(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  name_ml TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  is_live BOOLEAN NOT NULL DEFAULT FALSE,
  early_access_requests INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (district_id, name)
);

CREATE TABLE IF NOT EXISTS public.local_bodies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  taluk_id UUID NOT NULL REFERENCES public.taluks(id) ON DELETE CASCADE,
  district_id UUID NOT NULL REFERENCES public.districts(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  name_ml TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('municipality', 'grama_panchayat', 'corporation')),
  slug TEXT NOT NULL UNIQUE,
  is_live BOOLEAN NOT NULL DEFAULT FALSE,
  early_access_requests INTEGER NOT NULL DEFAULT 0,
  centroid_lat DOUBLE PRECISION,
  centroid_lng DOUBLE PRECISION,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (taluk_id, name)
);

-- ----------------------------------------------------------------------------
-- 2. Admin Users (Allowlist for Strict RLS)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  full_name TEXT,
  role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin', 'moderator')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Security-definer helper so RLS policies can check admin_users safely
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    (auth.jwt() ->> 'email') IN (SELECT email FROM public.admin_users),
    FALSE
  );
$$;

-- ----------------------------------------------------------------------------
-- 3. Waste Reports (PostGIS Point + Deduplication Link)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.waste_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tracking_code TEXT NOT NULL UNIQUE DEFAULT ('KLR-' || UPPER(SUBSTRING(REPLACE(gen_random_uuid()::TEXT, '-', ''), 1, 8))),
  local_body_id UUID NOT NULL REFERENCES public.local_bodies(id),
  taluk_id UUID NOT NULL REFERENCES public.taluks(id),
  district_id UUID NOT NULL REFERENCES public.districts(id),
  location GEOGRAPHY(Point, 4326) NOT NULL,
  lat DOUBLE PRECISION NOT NULL,
  lng DOUBLE PRECISION NOT NULL,
  address_text TEXT,
  photo_url TEXT NOT NULL,
  photo_path TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Mixed',
  severity TEXT NOT NULL DEFAULT 'medium' CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  description TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'cleaned', 'spam')),
  parent_hotspot_id UUID REFERENCES public.waste_reports(id) ON DELETE SET NULL,
  verified_ist_timestamp TEXT NOT NULL,
  token_jti TEXT NOT NULL UNIQUE,
  reporter_session_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  cleaned_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_waste_reports_location ON public.waste_reports USING GIST (location);
CREATE INDEX IF NOT EXISTS idx_waste_reports_created_at ON public.waste_reports (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_waste_reports_status ON public.waste_reports (status);
CREATE INDEX IF NOT EXISTS idx_waste_reports_district_id ON public.waste_reports (district_id);
CREATE INDEX IF NOT EXISTS idx_waste_reports_taluk_id ON public.waste_reports (taluk_id);
CREATE INDEX IF NOT EXISTS idx_waste_reports_local_body_id ON public.waste_reports (local_body_id);

-- Automatically populate PostGIS geography point from lat/lng on insert/update
CREATE OR REPLACE FUNCTION public.sync_waste_report_location()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.location := ST_SetSRID(ST_MakePoint(NEW.lng, NEW.lat), 4326)::GEOGRAPHY;
  IF NEW.status = 'cleaned' AND OLD.status IS DISTINCT FROM 'cleaned' AND NEW.cleaned_at IS NULL THEN
    NEW.cleaned_at := NOW();
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_sync_waste_report_location ON public.waste_reports;
CREATE TRIGGER trg_sync_waste_report_location
  BEFORE INSERT OR UPDATE ON public.waste_reports
  FOR EACH ROW
  EXECUTE FUNCTION public.sync_waste_report_location();

-- ----------------------------------------------------------------------------
-- 4. Authority Contacts & Automated Notification Logs
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.local_body_authorities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  local_body_id UUID NOT NULL REFERENCES public.local_bodies(id) ON DELETE CASCADE,
  authority_name TEXT NOT NULL,
  email TEXT NOT NULL,
  telegram_chat_id TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (local_body_id, email)
);

CREATE TABLE IF NOT EXISTS public.authority_notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id UUID NOT NULL REFERENCES public.waste_reports(id) ON DELETE CASCADE,
  authority_id UUID REFERENCES public.local_body_authorities(id) ON DELETE SET NULL,
  channel TEXT NOT NULL DEFAULT 'email' CHECK (channel IN ('email', 'telegram')),
  status TEXT NOT NULL CHECK (status IN ('sent', 'failed', 'deduplicated')),
  provider_message_id TEXT,
  error_message TEXT,
  attempt_count INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_attempt_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_authority_notifications_report ON public.authority_notifications (report_id);
CREATE INDEX IF NOT EXISTS idx_authority_notifications_created ON public.authority_notifications (created_at DESC);

-- ----------------------------------------------------------------------------
-- 5. Anonymous Telemetry & AI API Call Logs
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.app_telemetry (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_name TEXT NOT NULL CHECK (event_name IN ('page_view', 'report_submitted', 'segregate_scan')),
  session_id TEXT NOT NULL,
  path TEXT,
  local_body_id UUID REFERENCES public.local_bodies(id) ON DELETE SET NULL,
  metadata JSONB DEFAULT '{}'::JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_app_telemetry_created_at ON public.app_telemetry (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_app_telemetry_event_name ON public.app_telemetry (event_name);

CREATE TABLE IF NOT EXISTS public.ai_api_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  endpoint TEXT NOT NULL DEFAULT 'classify-waste',
  session_id TEXT,
  status TEXT NOT NULL DEFAULT 'success' CHECK (status IN ('success', 'error')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_ai_api_logs_created_at ON public.ai_api_logs (created_at DESC);

-- ----------------------------------------------------------------------------
-- 6. Row-Level Security (RLS)
-- ----------------------------------------------------------------------------
ALTER TABLE public.districts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.taluks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.local_bodies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.waste_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.local_body_authorities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.authority_notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_telemetry ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_api_logs ENABLE ROW LEVEL SECURITY;

-- Geographic tables: public read, admin write
CREATE POLICY "Public read districts" ON public.districts FOR SELECT USING (TRUE);
CREATE POLICY "Admin update districts" ON public.districts FOR UPDATE USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Public read taluks" ON public.taluks FOR SELECT USING (TRUE);
CREATE POLICY "Admin update taluks" ON public.taluks FOR UPDATE USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Public read local_bodies" ON public.local_bodies FOR SELECT USING (TRUE);
CREATE POLICY "Admin update local_bodies" ON public.local_bodies FOR UPDATE USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Admin users: strictly admin-only
CREATE POLICY "Admin read admin_users" ON public.admin_users FOR SELECT USING (public.is_admin());

-- Waste reports: public read non-spam (admins read all), public insert, admin update/delete
CREATE POLICY "Public read non-spam reports" ON public.waste_reports
  FOR SELECT USING (status <> 'spam' OR public.is_admin());

CREATE POLICY "Public insert waste reports" ON public.waste_reports
  FOR INSERT WITH CHECK (
    status = 'active'
    AND lat BETWEEN 8.0 AND 13.0
    AND lng BETWEEN 74.0 AND 78.0
  );

CREATE POLICY "Admin update waste reports" ON public.waste_reports
  FOR UPDATE USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Admin delete waste reports" ON public.waste_reports
  FOR DELETE USING (public.is_admin());

-- Authorities & notifications: strictly admin-only (Edge Functions use service_role)
CREATE POLICY "Admin manage authorities" ON public.local_body_authorities
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Admin manage notifications" ON public.authority_notifications
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Telemetry: public insert, admin read
CREATE POLICY "Public insert telemetry" ON public.app_telemetry
  FOR INSERT WITH CHECK (TRUE);

CREATE POLICY "Admin read telemetry" ON public.app_telemetry
  FOR SELECT USING (public.is_admin());

CREATE POLICY "Admin read ai_api_logs" ON public.ai_api_logs
  FOR SELECT USING (public.is_admin());

-- ----------------------------------------------------------------------------
-- 7. Storage Bucket for Watermarked Photos
-- ----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('waste-photos', 'waste-photos', TRUE, 1048576, ARRAY['image/jpeg', 'image/webp', 'image/png'])
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read waste photos" ON storage.objects
  FOR SELECT USING (bucket_id = 'waste-photos');

CREATE POLICY "Public upload waste photos" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'waste-photos');

CREATE POLICY "Admin delete waste photos" ON storage.objects
  FOR DELETE USING (bucket_id = 'waste-photos' AND public.is_admin());

-- ----------------------------------------------------------------------------
-- 8. RPCs: Rankings, Early Access, PostGIS Deduplication & Admin Metrics
-- ----------------------------------------------------------------------------

-- 8A. Daily Most Polluted District Banner (resets at 12:00 AM IST, falls back to Yesterday if today is 0)
CREATE OR REPLACE FUNCTION public.get_daily_top_district()
RETURNS TABLE (
  district_id UUID,
  district_name TEXT,
  district_name_ml TEXT,
  district_slug TEXT,
  report_count BIGINT,
  active_count BIGINT,
  is_fallback_yesterday BOOLEAN,
  ist_date DATE
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_today_ist DATE := (NOW() AT TIME ZONE 'Asia/Kolkata')::DATE;
  v_yesterday_ist DATE := ((NOW() AT TIME ZONE 'Asia/Kolkata')::DATE - INTERVAL '1 day')::DATE;
  v_today_total BIGINT;
BEGIN
  SELECT COUNT(*) INTO v_today_total
  FROM public.waste_reports wr
  WHERE (wr.created_at AT TIME ZONE 'Asia/Kolkata')::DATE = v_today_ist
    AND wr.status <> 'spam';

  IF v_today_total > 0 THEN
    RETURN QUERY
    SELECT
      d.id,
      d.name,
      d.name_ml,
      d.slug,
      COUNT(wr.id) AS report_count,
      COUNT(wr.id) FILTER (WHERE wr.status = 'active') AS active_count,
      FALSE AS is_fallback_yesterday,
      v_today_ist AS ist_date
    FROM public.waste_reports wr
    JOIN public.districts d ON d.id = wr.district_id
    WHERE (wr.created_at AT TIME ZONE 'Asia/Kolkata')::DATE = v_today_ist
      AND wr.status <> 'spam'
    GROUP BY d.id, d.name, d.name_ml, d.slug
    ORDER BY report_count DESC, active_count DESC
    LIMIT 1;
  ELSE
    RETURN QUERY
    SELECT
      d.id,
      d.name,
      d.name_ml,
      d.slug,
      COUNT(wr.id) AS report_count,
      COUNT(wr.id) FILTER (WHERE wr.status = 'active') AS active_count,
      TRUE AS is_fallback_yesterday,
      v_yesterday_ist AS ist_date
    FROM public.waste_reports wr
    JOIN public.districts d ON d.id = wr.district_id
    WHERE (wr.created_at AT TIME ZONE 'Asia/Kolkata')::DATE = v_yesterday_ist
      AND wr.status <> 'spam'
    GROUP BY d.id, d.name, d.name_ml, d.slug
    ORDER BY report_count DESC, active_count DESC
    LIMIT 1;
  END IF;
END;
$$;

-- 8B. Top 3 Hotspot Ranking (Panchayat/Municipality or Taluk)
CREATE OR REPLACE FUNCTION public.get_top_reported_areas(
  scope TEXT DEFAULT 'local_body',
  days INT DEFAULT 7
)
RETURNS TABLE (
  rank BIGINT,
  area_id UUID,
  area_name TEXT,
  area_name_ml TEXT,
  area_slug TEXT,
  area_type TEXT,
  parent_name TEXT,
  active_count BIGINT,
  cleaned_count BIGINT,
  total_count BIGINT
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_cutoff TIMESTAMPTZ := NOW() - (GREATEST(days, 1) || ' days')::INTERVAL;
BEGIN
  IF scope = 'taluk' THEN
    RETURN QUERY
    SELECT
      ROW_NUMBER() OVER (ORDER BY COUNT(wr.id) FILTER (WHERE wr.status = 'active') DESC, COUNT(wr.id) DESC) AS rank,
      t.id AS area_id,
      t.name AS area_name,
      t.name_ml AS area_name_ml,
      t.slug AS area_slug,
      'taluk'::TEXT AS area_type,
      d.name AS parent_name,
      COUNT(wr.id) FILTER (WHERE wr.status = 'active') AS active_count,
      COUNT(wr.id) FILTER (WHERE wr.status = 'cleaned') AS cleaned_count,
      COUNT(wr.id) AS total_count
    FROM public.taluks t
    JOIN public.districts d ON d.id = t.district_id
    LEFT JOIN public.waste_reports wr
      ON wr.taluk_id = t.id
      AND wr.status <> 'spam'
      AND wr.created_at >= v_cutoff
    WHERE t.is_live = TRUE
    GROUP BY t.id, t.name, t.name_ml, t.slug, d.name
    HAVING COUNT(wr.id) > 0
    ORDER BY active_count DESC, total_count DESC
    LIMIT 3;
  ELSE
    RETURN QUERY
    SELECT
      ROW_NUMBER() OVER (ORDER BY COUNT(wr.id) FILTER (WHERE wr.status = 'active') DESC, COUNT(wr.id) DESC) AS rank,
      lb.id AS area_id,
      lb.name AS area_name,
      lb.name_ml AS area_name_ml,
      lb.slug AS area_slug,
      lb.type AS area_type,
      t.name AS parent_name,
      COUNT(wr.id) FILTER (WHERE wr.status = 'active') AS active_count,
      COUNT(wr.id) FILTER (WHERE wr.status = 'cleaned') AS cleaned_count,
      COUNT(wr.id) AS total_count
    FROM public.local_bodies lb
    JOIN public.taluks t ON t.id = lb.taluk_id
    LEFT JOIN public.waste_reports wr
      ON wr.local_body_id = lb.id
      AND wr.status <> 'spam'
      AND wr.created_at >= v_cutoff
    WHERE lb.is_live = TRUE
    GROUP BY lb.id, lb.name, lb.name_ml, lb.slug, lb.type, t.name
    HAVING COUNT(wr.id) > 0
    ORDER BY active_count DESC, total_count DESC
    LIMIT 3;
  END IF;
END;
$$;

-- 8C. Early Access Counter for Inactive Regions
CREATE OR REPLACE FUNCTION public.increment_early_access(
  target_type TEXT,
  target_id UUID
)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_new_count INTEGER := 0;
BEGIN
  IF target_type = 'district' THEN
    UPDATE public.districts
    SET early_access_requests = early_access_requests + 1
    WHERE id = target_id
    RETURNING early_access_requests INTO v_new_count;
  ELSIF target_type = 'taluk' THEN
    UPDATE public.taluks
    SET early_access_requests = early_access_requests + 1
    WHERE id = target_id
    RETURNING early_access_requests INTO v_new_count;
  END IF;
  RETURN COALESCE(v_new_count, 0);
END;
$$;

-- 8D. PostGIS 50m / 24h Deduplication Helper (for Edge Function)
CREATE OR REPLACE FUNCTION public.find_nearby_active_hotspot(
  p_lat DOUBLE PRECISION,
  p_lng DOUBLE PRECISION,
  p_exclude_id UUID
)
RETURNS UUID
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT id
  FROM public.waste_reports
  WHERE id <> p_exclude_id
    AND status = 'active'
    AND parent_hotspot_id IS NULL
    AND created_at >= NOW() - INTERVAL '24 hours'
    AND ST_DWithin(
      location,
      ST_SetSRID(ST_MakePoint(p_lng, p_lat), 4326)::GEOGRAPHY,
      50.0
    )
  ORDER BY created_at ASC
  LIMIT 1;
$$;

-- 8E. Admin Metrics RPC (Strictly Admin-Only)
CREATE OR REPLACE FUNCTION public.get_admin_metrics()
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_today_ist DATE := (NOW() AT TIME ZONE 'Asia/Kolkata')::DATE;
  v_requests_today BIGINT;
  v_dau_today BIGINT;
  v_avg_dau_30d NUMERIC;
  v_active_reports BIGINT;
  v_cleaned_reports BIGINT;
  v_ai_calls_today BIGINT;
  v_daily_trend JSONB;
  v_hourly_peak JSONB;
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Unauthorized: Admin access required';
  END IF;

  SELECT COUNT(*), COUNT(DISTINCT session_id)
  INTO v_requests_today, v_dau_today
  FROM public.app_telemetry
  WHERE (created_at AT TIME ZONE 'Asia/Kolkata')::DATE = v_today_ist;

  SELECT COALESCE(AVG(daily_dau), 0)
  INTO v_avg_dau_30d
  FROM (
    SELECT (created_at AT TIME ZONE 'Asia/Kolkata')::DATE AS d, COUNT(DISTINCT session_id) AS daily_dau
    FROM public.app_telemetry
    WHERE created_at >= NOW() - INTERVAL '30 days'
    GROUP BY d
  ) sub;

  SELECT
    COUNT(*) FILTER (WHERE status = 'active'),
    COUNT(*) FILTER (WHERE status = 'cleaned')
  INTO v_active_reports, v_cleaned_reports
  FROM public.waste_reports;

  SELECT COUNT(*)
  INTO v_ai_calls_today
  FROM public.ai_api_logs
  WHERE (created_at AT TIME ZONE 'Asia/Kolkata')::DATE = v_today_ist;

  SELECT COALESCE(jsonb_agg(row_to_json(t) ORDER BY t.date), '[]'::JSONB)
  INTO v_daily_trend
  FROM (
    SELECT
      gs::DATE::TEXT AS date,
      COALESCE(tel.req_count, 0) AS requests,
      COALESCE(tel.dau_count, 0) AS dau,
      COALESCE(rep.rep_count, 0) AS reports
    FROM generate_series(v_today_ist - INTERVAL '29 days', v_today_ist, INTERVAL '1 day') AS gs
    LEFT JOIN (
      SELECT
        (created_at AT TIME ZONE 'Asia/Kolkata')::DATE AS d,
        COUNT(*) AS req_count,
        COUNT(DISTINCT session_id) AS dau_count
      FROM public.app_telemetry
      WHERE created_at >= NOW() - INTERVAL '31 days'
      GROUP BY d
    ) tel ON tel.d = gs::DATE
    LEFT JOIN (
      SELECT
        (created_at AT TIME ZONE 'Asia/Kolkata')::DATE AS d,
        COUNT(*) AS rep_count
      FROM public.waste_reports
      WHERE status <> 'spam' AND created_at >= NOW() - INTERVAL '31 days'
      GROUP BY d
    ) rep ON rep.d = gs::DATE
  ) t;

  SELECT COALESCE(jsonb_agg(row_to_json(h) ORDER BY h.hour_ist), '[]'::JSONB)
  INTO v_hourly_peak
  FROM (
    SELECT
      hr AS hour_ist,
      LPAD(hr::TEXT, 2, '0') || ':00' AS label,
      COALESCE(cnt, 0) AS requests
    FROM generate_series(0, 23) AS hr
    LEFT JOIN (
      SELECT
        EXTRACT(HOUR FROM (created_at AT TIME ZONE 'Asia/Kolkata'))::INT AS h_ist,
        COUNT(*) AS cnt
      FROM public.app_telemetry
      WHERE created_at >= NOW() - INTERVAL '7 days'
      GROUP BY h_ist
    ) sub ON sub.h_ist = hr
  ) h;

  RETURN jsonb_build_object(
    'requests_today', COALESCE(v_requests_today, 0),
    'dau_today', COALESCE(v_dau_today, 0),
    'avg_dau_30d', ROUND(COALESCE(v_avg_dau_30d, 0), 1),
    'total_active_reports', COALESCE(v_active_reports, 0),
    'total_cleaned_reports', COALESCE(v_cleaned_reports, 0),
    'ai_api_calls_today', COALESCE(v_ai_calls_today, 0),
    'daily_trend_30d', v_daily_trend,
    'hourly_peak_ist', v_hourly_peak
  );
END;
$$;
