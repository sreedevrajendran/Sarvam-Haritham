-- Early Access Subscribers & Area-Live Notifications
CREATE TABLE IF NOT EXISTS public.early_access_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  target_type TEXT NOT NULL CHECK (target_type IN ('district', 'taluk')),
  target_id UUID NOT NULL,
  target_name TEXT NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  user_email TEXT,
  user_name TEXT,
  status TEXT NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'notified')),
  notified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_early_access_target ON public.early_access_subscribers (target_id, status);
CREATE INDEX IF NOT EXISTS idx_early_access_user ON public.early_access_subscribers (user_id);

ALTER TABLE public.early_access_subscribers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can subscribe to early access" ON public.early_access_subscribers
  FOR INSERT WITH CHECK (status = 'waiting');

CREATE POLICY "Public read early access subscriptions" ON public.early_access_subscribers
  FOR SELECT USING (TRUE);

CREATE POLICY "Admin update early access notifications" ON public.early_access_subscribers
  FOR UPDATE USING (public.is_admin()) WITH CHECK (public.is_admin());
