-- Security Hardening: Tighten RLS policies (eliminate open reads, IDOR, and self-approval)
-- and enforce DB-level rate limiting & input validation.

-- 1. report_removal_requests: strictly owner or admin read, admin-only update, owner-checked insert
DROP POLICY IF EXISTS "Public read removal requests by id or owner" ON public.report_removal_requests;
DROP POLICY IF EXISTS "Users read own or admin reads all removal requests" ON public.report_removal_requests;
CREATE POLICY "Owner or admin read removal requests" ON public.report_removal_requests
  FOR SELECT USING (public.is_admin() OR reporter_user_id = auth.uid());

DROP POLICY IF EXISTS "Users can mark own removal feedback seen" ON public.report_removal_requests;

DROP POLICY IF EXISTS "Anyone can submit pending removal request" ON public.report_removal_requests;
CREATE POLICY "Authenticated owner can submit pending removal request" ON public.report_removal_requests
  FOR INSERT WITH CHECK (
    status = 'pending'
    AND (reporter_user_id IS NULL OR reporter_user_id = auth.uid())
    AND char_length(trim(reason)) BETWEEN 5 AND 500
  );

-- 2. early_access_subscribers: protect subscriber PII (email/name) from public SELECT
DROP POLICY IF EXISTS "Public read early access subscriptions" ON public.early_access_subscribers;
CREATE POLICY "Owner or admin read early access subscriptions" ON public.early_access_subscribers
  FOR SELECT USING (public.is_admin() OR user_id = auth.uid());

DROP POLICY IF EXISTS "Anyone can subscribe to early access" ON public.early_access_subscribers;
CREATE POLICY "User can subscribe to early access" ON public.early_access_subscribers
  FOR INSERT WITH CHECK (
    status = 'waiting'
    AND (user_id IS NULL OR user_id = auth.uid())
  );

-- 3. waste_reports: prevent reporter_user_id spoofing and enforce description length
DROP POLICY IF EXISTS "Public insert waste reports" ON public.waste_reports;
CREATE POLICY "Authenticated insert waste reports" ON public.waste_reports
  FOR INSERT WITH CHECK (
    status = 'active'
    AND lat BETWEEN 8.0 AND 13.0
    AND lng BETWEEN 74.0 AND 78.0
    AND (reporter_user_id IS NULL OR reporter_user_id = auth.uid())
    AND char_length(coalesce(description, '')) <= 500
  );

-- 4. DB-level Rate Limiting Triggers
CREATE OR REPLACE FUNCTION public.enforce_report_rate_limit()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  recent_count INT;
BEGIN
  IF NEW.reporter_user_id IS NOT NULL THEN
    SELECT COUNT(*) INTO recent_count
    FROM public.waste_reports
    WHERE reporter_user_id = NEW.reporter_user_id
      AND created_at >= NOW() - INTERVAL '10 minutes';

    IF recent_count >= 5 THEN
      RAISE EXCEPTION 'Rate limit exceeded: please wait before submitting another report';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_waste_reports_rate_limit ON public.waste_reports;
CREATE TRIGGER trg_waste_reports_rate_limit
  BEFORE INSERT ON public.waste_reports
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_report_rate_limit();

CREATE OR REPLACE FUNCTION public.enforce_removal_rate_limit()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  pending_count INT;
BEGIN
  IF NEW.reporter_user_id IS NOT NULL THEN
    SELECT COUNT(*) INTO pending_count
    FROM public.report_removal_requests
    WHERE reporter_user_id = NEW.reporter_user_id
      AND status = 'pending';

    IF pending_count >= 5 THEN
      RAISE EXCEPTION 'Rate limit exceeded: too many pending removal requests';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_removal_requests_rate_limit ON public.report_removal_requests;
CREATE TRIGGER trg_removal_requests_rate_limit
  BEFORE INSERT ON public.report_removal_requests
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_removal_rate_limit();
