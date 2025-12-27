import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { eventId, ticketTypeId, buyerName, buyerEmail, buyerPhone, withTransport, totalAmount } = body

    // Validate required fields
    if (!eventId || !ticketTypeId || !buyerName || !buyerEmail || !buyerPhone || totalAmount === undefined) {
      return NextResponse.json({ error: "Faltan campos requeridos" }, { status: 400 })
    }

    const supabase = await createClient()

    // Generate order number
    const timestamp = Date.now().toString(36).toUpperCase()
    const random = Math.random().toString(36).substring(2, 6).toUpperCase()
    const orderNumber = `LATIDO-${timestamp}-${random}`

    // Create order
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        order_number: orderNumber,
        event_id: eventId,
        ticket_type_id: ticketTypeId,
        buyer_name: buyerName,
        buyer_email: buyerEmail,
        buyer_phone: buyerPhone,
        with_transport: withTransport,
        total_amount: totalAmount,
        status: "pending",
      })
      .select()
      .single()

    if (orderError || !order) {
      console.error("[v0] Error creating order:", orderError)
      return NextResponse.json({ error: "Error al crear la orden" }, { status: 500 })
    }

    // Create attendee
    const qrCode = `${orderNumber}-${buyerEmail}-${Date.now()}`

    const { data: attendee, error: attendeeError } = await supabase
      .from("attendees")
      .insert({
        order_id: order.id,
        event_id: eventId,
        ticket_type_id: ticketTypeId,
        name: buyerName,
        email: buyerEmail,
        phone: buyerPhone,
        with_transport: withTransport,
        qr_code: qrCode,
      })
      .select()
      .single()

    if (attendeeError || !attendee) {
      console.error("[v0] Error creating attendee:", attendeeError)
      // Rollback order
      await supabase.from("orders").delete().eq("id", order.id)
      return NextResponse.json({ error: "Error al crear el asistente" }, { status: 500 })
    }

    // Increment sold count
    const { error: updateError } = await supabase.rpc("increment_ticket_sold", { ticket_id: ticketTypeId })

    if (updateError) {
      console.error("[v0] Error incrementing ticket sold:", updateError)
    }

    return NextResponse.json({ orderNumber, orderId: order.id })
  } catch (error) {
    console.error("[v0] Unexpected error:", error)
    return NextResponse.json({ error: "Error inesperado al procesar la orden" }, { status: 500 })
  }
}
