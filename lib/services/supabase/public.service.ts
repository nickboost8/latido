import { createClient } from "@/lib/supabase/client"
import type { Event, TicketType } from "@/lib/types/database"

export async function getActiveEvent(): Promise<Event | null> {
  try {
    const supabase = createClient()
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("active", true)
      .order("date", { ascending: true })
      .limit(1)
      .single()

    if (error) {
      console.error("[v0] Error fetching active event:", error)
      return null
    }

    return data
  } catch (error) {
    console.error("[v0] Exception fetching active event:", error)
    return null
  }
}

export async function getActiveTickets(eventId: string): Promise<TicketType[]> {
  try {
    const supabase = createClient()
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
  } catch (error) {
    console.error("[v0] Exception fetching tickets:", error)
    return []
  }
}

export async function getFAQContent(): Promise<Array<{ question: string; answer: string }>> {
  try {
    const supabase = createClient()
    const { data, error } = await supabase
      .from("content_sections")
      .select("content")
      .eq("section_key", "faq")
      .eq("active", true)
      .single()

    if (error || !data?.content) {
      return []
    }

    // content is JSONB with structure: { items: [{ question, answer }] }
    const content = data.content as { items?: Array<{ question: string; answer: string }> }
    return content.items || []
  } catch (error) {
    console.error("[v0] Exception fetching FAQ:", error)
    return []
  }
}
