import { createClient as createServerClient } from "@/lib/supabase/server"
import type { Event } from "@/lib/types/database"

export async function getActiveEvent(): Promise<Event | null> {
  const supabase = await createServerClient()

  const { data, error } = await supabase.from("events").select("*").eq("active", true).single()

  if (error) {
    console.error("[v0] Error fetching active event:", error)
    return null
  }

  return data
}

export async function updateEvent(id: string, updates: Partial<Event>): Promise<Event | null> {
  const supabase = await createServerClient()

  const { data, error } = await supabase.from("events").update(updates).eq("id", id).select().single()

  if (error) {
    console.error("[v0] Error updating event:", error)
    return null
  }

  return data
}

export async function getExactLocation(eventId: string, userEmail?: string): Promise<string | null> {
  const supabase = await createServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  const isAdmin = user?.user_metadata?.is_admin === true

  if (isAdmin) {
    const { data } = await supabase.from("events").select("exact_location").eq("id", eventId).single()
    return data?.exact_location || null
  }

  if (userEmail) {
    const { data: orders } = await supabase
      .from("orders")
      .select("status")
      .eq("event_id", eventId)
      .eq("buyer_email", userEmail)
      .eq("status", "paid")

    if (orders && orders.length > 0) {
      const { data } = await supabase.from("events").select("exact_location").eq("id", eventId).single()
      return data?.exact_location || null
    }
  }

  return null
}
