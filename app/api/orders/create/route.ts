import { NextResponse } from "next/server"
import { createOrder } from "@/lib/services/supabase/order.service"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { eventId, ticketTypeId, buyerName, buyerEmail, buyerPhone, withTransport, totalAmount } = body

    // Validate required fields
    if (!eventId || !ticketTypeId || !buyerName || !buyerEmail || !buyerPhone || totalAmount === undefined) {
      return NextResponse.json({ error: "Faltan campos requeridos" }, { status: 400 })
    }

    // Create order using service (includes unified quota validation)
    const result = await createOrder({
      eventId,
      ticketTypeId,
      buyerName,
      buyerEmail,
      buyerPhone,
      withTransport: withTransport || false,
      totalAmount,
    })

    if (!result) {
      return NextResponse.json({ error: "Error al crear la orden" }, { status: 500 })
    }

    // Check if event is sold out
    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    return NextResponse.json({ orderNumber: result.order.order_number, orderId: result.order.id })
  } catch (error) {
    console.error("[v0] Unexpected error:", error)
    return NextResponse.json({ error: "Error inesperado al procesar la orden" }, { status: 500 })
  }
}
