import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET() {
  try {
    const supabase = await createClient()

    // Check if user is admin
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user || !user.user_metadata?.is_admin) {
      return NextResponse.json({ error: "No autorizado" }, { status: 403 })
    }

    const { data: media, error } = await supabase
      .from("media_assets")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error("[v0] Error fetching media:", error)
      return NextResponse.json({ error: "Error al cargar media" }, { status: 500 })
    }

    return NextResponse.json(media || [])
  } catch (error) {
    console.error("[v0] Unexpected error:", error)
    return NextResponse.json({ error: "Error inesperado" }, { status: 500 })
  }
}
