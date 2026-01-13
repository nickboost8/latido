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

  // First get the media to get the storage path
  const { data: media } = await supabase.from("media_assets").select("url").eq("id", id).single()

  if (media && media.url) {
    // Extract filename from URL
    const filename = media.url.split("/").pop()
    if (filename) {
      // Delete from storage
      await supabase.storage.from("event-media").remove([filename])
    }
  }

  // Delete from database
  const { error } = await supabase.from("media_assets").delete().eq("id", id)

  if (error) {
    console.error("[v0] Error deleting media:", error)
    return false
  }

  return true
}

/**
 * Upload file to Supabase Storage and create media asset record
 * @param file File to upload
 * @param key Unique key for the media (e.g., 'hero_video', 'gallery_1')
 * @param type Type of media ('video', 'image', 'audio')
 * @param altText Optional alt text for accessibility
 * @returns MediaAsset or null if error
 */
export async function uploadMedia(
  file: File,
  key: string,
  type: "video" | "image" | "audio",
  altText?: string,
): Promise<MediaAsset | null> {
  const supabase = await createServerClient()

  // Generate unique filename
  const fileExt = file.name.split(".").pop()
  const fileName = `${key}-${Date.now()}.${fileExt}`

  // Upload to storage
  const { data: uploadData, error: uploadError } = await supabase.storage
    .from("event-media")
    .upload(fileName, file, {
      cacheControl: "3600",
      upsert: false,
    })

  if (uploadError) {
    console.error("[v0] Error uploading file:", uploadError)
    return null
  }

  // Get public URL
  const {
    data: { publicUrl },
  } = supabase.storage.from("event-media").getPublicUrl(fileName)

  // Create media asset record
  return createMedia({
    key,
    type,
    url: publicUrl,
    alt_text: altText || null,
    active: true,
  })
}
