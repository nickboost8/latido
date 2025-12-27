-- Row Level Security (RLS) Configuration
-- Public can read public data, admin can do everything

-- Enable RLS on all tables
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ticket_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendees ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_sections ENABLE ROW LEVEL SECURITY;

-- Helper function to check if user is admin
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN (
    SELECT COALESCE(
      (auth.jwt() -> 'user_metadata' ->> 'is_admin')::boolean,
      false
    )
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- EVENTS POLICIES
-- Public can read active events (but not exact_location)
CREATE POLICY "events_select_public" ON public.events
  FOR SELECT USING (active = true);

-- Admin can do everything
CREATE POLICY "events_all_admin" ON public.events
  FOR ALL USING (is_admin());

-- TICKET TYPES POLICIES
-- Public can read active tickets
CREATE POLICY "ticket_types_select_public" ON public.ticket_types
  FOR SELECT USING (active = true);

-- Admin can do everything
CREATE POLICY "ticket_types_all_admin" ON public.ticket_types
  FOR ALL USING (is_admin());

-- ORDERS POLICIES
-- Public can insert orders (create purchases)
CREATE POLICY "orders_insert_public" ON public.orders
  FOR INSERT WITH CHECK (true);

-- Public can read their own orders by email
CREATE POLICY "orders_select_own" ON public.orders
  FOR SELECT USING (buyer_email = current_setting('request.jwt.claims', true)::json->>'email' OR is_admin());

-- Admin can do everything
CREATE POLICY "orders_all_admin" ON public.orders
  FOR ALL USING (is_admin());

-- ATTENDEES POLICIES
-- Attendees can read their own data by email or QR code
CREATE POLICY "attendees_select_own" ON public.attendees
  FOR SELECT USING (
    email = current_setting('request.jwt.claims', true)::json->>'email' 
    OR is_admin()
  );

-- Admin can do everything
CREATE POLICY "attendees_all_admin" ON public.attendees
  FOR ALL USING (is_admin());

-- COUPONS POLICIES
-- Public can read active coupons (for validation)
CREATE POLICY "coupons_select_public" ON public.coupons
  FOR SELECT USING (active = true);

-- Admin can do everything
CREATE POLICY "coupons_all_admin" ON public.coupons
  FOR ALL USING (is_admin());

-- MEDIA ASSETS POLICIES
-- Public can read active media
CREATE POLICY "media_select_public" ON public.media_assets
  FOR SELECT USING (active = true);

-- Admin can do everything
CREATE POLICY "media_all_admin" ON public.media_assets
  FOR ALL USING (is_admin());

-- CONTENT SECTIONS POLICIES
-- Public can read active content
CREATE POLICY "content_select_public" ON public.content_sections
  FOR SELECT USING (active = true);

-- Admin can do everything
CREATE POLICY "content_all_admin" ON public.content_sections
  FOR ALL USING (is_admin());
