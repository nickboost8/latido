import { createClient as createServerClient } from "@/lib/supabase/server"
import type { MediaAsset } from "@/lib/types/database"

export async function getMediaByKey(key: string): Promise<MediaAsset | null> {
  const supabase = await createServerClient()

  const { data, error } = await supabase.from("media_assets").select("*").eq("key", key).eq("active", true).single()

  if (error) {
    return null
  }

  return data
}

export async function getAllMedia(): Promise<MediaAsset[]> {
  const supabase = await createServerClient()

  const { data, error } = await supabase.from("media_assets").select("*").order("created_at", { ascending: false })

  if (error) {
    console.error("[v0] Error fetching media:", error)
    return []
  }

  return data || []
}

export async function createMedia(
  media: Omit<MediaAsset, "id" | "created_at" | "updated_at">,
): Promise<MediaAsset | null> {
  const supabase = await createServerClient()

  const { data, error } = await supabase.from("media_assets").insert(media).select().single()

  if (error) {
    console.error("[v0] Error creating media:", error)
    return null
  }

  return data
}

export async function updateMedia(id: string, updates: Partial<MediaAsset>): Promise<MediaAsset | null> {
  const supabase = await createServerClient()

  const { data, error } = await supabase.from("media_assets").update(updates).eq("id", id).select().single()

  if (error) {
    console.error("[v0] Error updating media:", error)
    return null
  }

  return data
}

export async function deleteMedia(id: string): Promise<boolean> {
  const supabase = await createServerClient()

  const { error } = await supabase.from("media_assets").delete().eq("id", id)

  if (error) {
    console.error("[v0] Error deleting media:", error)
    return false
  }

  return true
}
