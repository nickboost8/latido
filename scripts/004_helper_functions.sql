-- Helper functions for incrementing counters

-- Increment ticket sold count
CREATE OR REPLACE FUNCTION increment_ticket_sold(ticket_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE public.ticket_types
  SET sold = sold + 1
  WHERE id = ticket_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Increment coupon uses
CREATE OR REPLACE FUNCTION increment_coupon_uses(coupon_code TEXT)
RETURNS void AS $$
BEGIN
  UPDATE public.coupons
  SET current_uses = current_uses + 1
  WHERE code = coupon_code;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
