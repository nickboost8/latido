import { createClient as createServerClient } from "@/lib/supabase/server"
import type { Coupon } from "@/lib/types/database"

export async function validateCoupon(code: string): Promise<Coupon | null> {
  const supabase = await createServerClient()

  const now = new Date().toISOString()

  const { data, error } = await supabase
    .from("coupons")
    .select("*")
    .eq("code", code)
    .eq("active", true)
    .lte("valid_from", now)
    .gte("valid_until", now)
    .single()

  if (error || !data) {
    return null
  }

  // Check if max uses reached
  if (data.current_uses >= data.max_uses) {
    return null
  }

  return data
}

export async function getAllCoupons(): Promise<Coupon[]> {
  const supabase = await createServerClient()

  const { data, error } = await supabase.from("coupons").select("*").order("created_at", { ascending: false })

  if (error) {
    console.error("[v0] Error fetching coupons:", error)
    return []
  }

  return data || []
}

export async function createCoupon(
  coupon: Omit<Coupon, "id" | "created_at" | "updated_at" | "current_uses">,
): Promise<Coupon | null> {
  const supabase = await createServerClient()

  const { data, error } = await supabase
    .from("coupons")
    .insert({
      ...coupon,
      current_uses: 0,
    })
    .select()
    .single()

  if (error) {
    console.error("[v0] Error creating coupon:", error)
    return null
  }

  return data
}

export async function updateCoupon(id: string, updates: Partial<Coupon>): Promise<Coupon | null> {
  const supabase = await createServerClient()

  const { data, error } = await supabase.from("coupons").update(updates).eq("id", id).select().single()

  if (error) {
    console.error("[v0] Error updating coupon:", error)
    return null
  }

  return data
}

export async function deleteCoupon(id: string): Promise<boolean> {
  const supabase = await createServerClient()

  const { error } = await supabase.from("coupons").delete().eq("id", id)

  if (error) {
    console.error("[v0] Error deleting coupon:", error)
    return false
  }

  return true
}

export async function incrementCouponUse(code: string): Promise<boolean> {
  const supabase = await createServerClient()

  const { error } = await supabase.rpc("increment_coupon_uses", { coupon_code: code })

  if (error) {
    console.error("[v0] Error incrementing coupon use:", error)
    return false
  }

  return true
}
