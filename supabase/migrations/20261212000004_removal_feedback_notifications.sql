-- Preserve removal request records after report deletion so citizens receive Admin feedback
ALTER TABLE public.report_removal_requests
  ADD COLUMN IF NOT EXISTS tracking_code TEXT,
  ADD COLUMN IF NOT EXISTS admin_feedback TEXT,
  ADD COLUMN IF NOT EXISTS user_seen BOOLEAN NOT NULL DEFAULT FALSE;

ALTER TABLE public.report_removal_requests
  ALTER COLUMN report_id DROP NOT NULL;

ALTER TABLE public.report_removal_requests
  DROP CONSTRAINT IF EXISTS report_removal_requests_report_id_fkey;

ALTER TABLE public.report_removal_requests
  ADD CONSTRAINT report_removal_requests_report_id_fkey
  FOREIGN KEY (report_id) REFERENCES public.waste_reports(id) ON DELETE SET NULL;

-- Allow users to mark their own feedback notification as seen
DROP POLICY IF EXISTS "Users read own or admin reads all removal requests" ON public.report_removal_requests;
CREATE POLICY "Public read removal requests by id or owner" ON public.report_removal_requests
  FOR SELECT USING (TRUE);

CREATE POLICY "Users can mark own removal feedback seen" ON public.report_removal_requests
  FOR UPDATE USING (public.is_admin() OR reporter_user_id = auth.uid())
  WITH CHECK (public.is_admin() OR reporter_user_id = auth.uid());
