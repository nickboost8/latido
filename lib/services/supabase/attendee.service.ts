import { createClient as createServerClient } from "@/lib/supabase/server"
import type { Attendee } from "@/lib/types/database"

export async function getAllAttendees(eventId: string): Promise<Attendee[]> {
  const supabase = await createServerClient()

  const { data, error } = await supabase
    .from("attendees")
    .select("*")
    .eq("event_id", eventId)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("[v0] Error fetching attendees:", error)
    return []
  }

  return data || []
}

export async function getAttendeeByQR(qrCode: string): Promise<Attendee | null> {
  const supabase = await createServerClient()

  const { data, error } = await supabase.from("attendees").select("*").eq("qr_code", qrCode).single()

  if (error) {
    console.error("[v0] Error fetching attendee by QR:", error)
    return null
  }

  return data
}

export async function checkInAttendee(id: string): Promise<Attendee | null> {
  const supabase = await createServerClient()

  const { data, error } = await supabase
    .from("attendees")
    .update({
      checked_in: true,
      check_in_time: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single()

  if (error) {
    console.error("[v0] Error checking in attendee:", error)
    return null
  }

  return data
}

export async function getAttendeeByEmail(email: string, eventId: string): Promise<Attendee | null> {
  const supabase = await createServerClient()

  const { data, error } = await supabase
    .from("attendees")
    .select("*")
    .eq("email", email)
    .eq("event_id", eventId)
    .single()

  if (error) {
    console.error("[v0] Error fetching attendee by email:", error)
    return null
  }

  return data
}
