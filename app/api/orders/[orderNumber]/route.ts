import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: Request, { params }: { params: { orderNumber: string } }) {
  try {
    const { orderNumber } = params

    if (!orderNumber) {
      return NextResponse.json({ error: "Número de orden requerido" }, { status: 400 })
    }

    const supabase = await createClient()

    // Fetch order
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .select("*")
      .eq("order_number", orderNumber)
      .single()

    if (orderError || !order) {
      return NextResponse.json({ error: "Orden no encontrada" }, { status: 404 })
    }

    // Fetch attendee
    const { data: attendee, error: attendeeError } = await supabase
      .from("attendees")
      .select("*")
      .eq("order_id", order.id)
      .single()

    if (attendeeError || !attendee) {
      return NextResponse.json({ error: "Asistente no encontrado" }, { status: 404 })
    }

    // Fetch ticket type
    const { data: ticket, error: ticketError } = await supabase
      .from("ticket_types")
      .select("*")
      .eq("id", order.ticket_type_id)
      .single()

    if (ticketError || !ticket) {
      return NextResponse.json({ error: "Tipo de ticket no encontrado" }, { status: 404 })
    }

    return NextResponse.json({ order, attendee, ticket })
  } catch (error) {
    console.error("[v0] Unexpected error:", error)
    return NextResponse.json({ error: "Error inesperado al cargar la orden" }, { status: 500 })
  }
}
