import { createClient as createServerClient } from "@/lib/supabase/server"
import type { ContentSection } from "@/lib/types/database"

export async function getContentByKey(key: string): Promise<ContentSection | null> {
  const supabase = await createServerClient()

  const { data, error } = await supabase
    .from("content_sections")
    .select("*")
    .eq("section_key", key)
    .eq("active", true)
    .single()

  if (error) {
    return null
  }

  return data
}

export async function getAllContent(): Promise<ContentSection[]> {
  const supabase = await createServerClient()

  const { data, error } = await supabase.from("content_sections").select("*").order("created_at", { ascending: false })

  if (error) {
    console.error("[v0] Error fetching content:", error)
    return []
  }

  return data || []
}

export async function updateContent(id: string, updates: Partial<ContentSection>): Promise<ContentSection | null> {
  const supabase = await createServerClient()

  const { data, error } = await supabase.from("content_sections").update(updates).eq("id", id).select().single()

  if (error) {
    console.error("[v0] Error updating content:", error)
    return null
  }

  return data
}
