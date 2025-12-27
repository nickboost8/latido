import { createClient as createServerClient } from "@/lib/supabase/server"
import type { TicketType } from "@/lib/types/database"

export async function getActiveTickets(eventId: string): Promise<TicketType[]> {
  const supabase = await createServerClient()

  const { data, error } = await supabase
    .from("ticket_types")
    .select("*")
    .eq("event_id", eventId)
    .eq("active", true)
    .order("price_without_transport", { ascending: true })

  if (error) {
    console.error("[v0] Error fetching tickets:", error)
    return []
  }

  return data || []
}

export async function getAllTickets(eventId: string): Promise<TicketType[]> {
  const supabase = await createServerClient()

  const { data, error } = await supabase
    .from("ticket_types")
    .select("*")
    .eq("event_id", eventId)
    .order("created_at", { ascending: true })

  if (error) {
    console.error("[v0] Error fetching all tickets:", error)
    return []
  }

  return data || []
}

export async function createTicket(
  ticket: Omit<TicketType, "id" | "created_at" | "updated_at">,
): Promise<TicketType | null> {
  const supabase = await createServerClient()

  const { data, error } = await supabase.from("ticket_types").insert(ticket).select().single()

  if (error) {
    console.error("[v0] Error creating ticket:", error)
    return null
  }

  return data
}

export async function updateTicket(id: string, updates: Partial<TicketType>): Promise<TicketType | null> {
  const supabase = await createServerClient()

  const { data, error } = await supabase.from("ticket_types").update(updates).eq("id", id).select().single()

  if (error) {
    console.error("[v0] Error updating ticket:", error)
    return null
  }

  return data
}

export async function deleteTicket(id: string): Promise<boolean> {
  const supabase = await createServerClient()

  const { error } = await supabase.from("ticket_types").delete().eq("id", id)

  if (error) {
    console.error("[v0] Error deleting ticket:", error)
    return false
  }

  return true
}
