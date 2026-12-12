-- Add reporter identity columns to waste_reports for OAuth-authenticated citizens
ALTER TABLE public.waste_reports
  ADD COLUMN IF NOT EXISTS reporter_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS reporter_name TEXT,
  ADD COLUMN IF NOT EXISTS reporter_email TEXT;

CREATE INDEX IF NOT EXISTS idx_waste_reports_reporter_user_id
  ON public.waste_reports (reporter_user_id);
