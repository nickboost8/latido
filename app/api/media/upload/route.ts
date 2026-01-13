import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File
    const key = formData.get("key") as string
    const type = formData.get("type") as "video" | "image" | "audio"
    const altText = formData.get("altText") as string | null

    if (!file || !key || !type) {
      return NextResponse.json({ error: "Faltan campos requeridos" }, { status: 400 })
    }

    const supabase = await createClient()

    // Check if user is admin
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user || !user.user_metadata?.is_admin) {
      return NextResponse.json({ error: "No autorizado" }, { status: 403 })
    }

    // Generate unique filename
    const fileExt = file.name.split(".").pop()
    const fileName = `${key}-${Date.now()}.${fileExt}`

    // Upload to storage
    const { error: uploadError } = await supabase.storage.from("event-media").upload(fileName, file, {
      cacheControl: "3600",
      upsert: false,
    })

    if (uploadError) {
      console.error("[v0] Error uploading file:", uploadError)
      return NextResponse.json({ error: "Error al subir el archivo" }, { status: 500 })
    }

    // Get public URL
    const {
      data: { publicUrl },
    } = supabase.storage.from("event-media").getPublicUrl(fileName)

    // Create or update media asset record
    // First check if key already exists
    const { data: existing } = await supabase.from("media_assets").select("id").eq("key", key).single()

    let mediaAsset

    if (existing) {
      // Update existing
      const { data, error } = await supabase
        .from("media_assets")
        .update({
          type,
          url: publicUrl,
          alt_text: altText || null,
          active: true,
        })
        .eq("id", existing.id)
        .select()
        .single()

      if (error) {
        console.error("[v0] Error updating media:", error)
        return NextResponse.json({ error: "Error al actualizar el registro" }, { status: 500 })
      }

      mediaAsset = data
    } else {
      // Create new
      const { data, error } = await supabase
        .from("media_assets")
        .insert({
          key,
          type,
          url: publicUrl,
          alt_text: altText || null,
          active: true,
        })
        .select()
        .single()

      if (error) {
        console.error("[v0] Error creating media:", error)
        return NextResponse.json({ error: "Error al crear el registro" }, { status: 500 })
      }

      mediaAsset = data
    }

    return NextResponse.json({ media: mediaAsset })
  } catch (error) {
    console.error("[v0] Unexpected error:", error)
    return NextResponse.json({ error: "Error inesperado al procesar la subida" }, { status: 500 })
  }
}
