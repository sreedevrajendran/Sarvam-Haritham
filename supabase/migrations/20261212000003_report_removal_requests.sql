-- Citizen Report Removal Requests (Admin Review Queue)
CREATE TABLE IF NOT EXISTS public.report_removal_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id UUID NOT NULL REFERENCES public.waste_reports(id) ON DELETE CASCADE,
  reporter_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  reporter_name TEXT,
  reporter_email TEXT,
  reason TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  reviewed_by TEXT,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_removal_requests_status ON public.report_removal_requests (status);
CREATE INDEX IF NOT EXISTS idx_removal_requests_report_id ON public.report_removal_requests (report_id);

ALTER TABLE public.report_removal_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit pending removal request" ON public.report_removal_requests
  FOR INSERT WITH CHECK (status = 'pending' AND char_length(trim(reason)) >= 3);

CREATE POLICY "Users read own or admin reads all removal requests" ON public.report_removal_requests
  FOR SELECT USING (public.is_admin() OR reporter_user_id = auth.uid());

CREATE POLICY "Admin update removal requests" ON public.report_removal_requests
  FOR UPDATE USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Admin delete removal requests" ON public.report_removal_requests
  FOR DELETE USING (public.is_admin());
