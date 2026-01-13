import { createClient as createServerClient } from "@/lib/supabase/server"
import type { Order, Attendee } from "@/lib/types/database"

function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `RITMOS-${timestamp}-${random}`
}

function generateQRCode(orderNumber: string, attendeeEmail: string): string {
  return `${orderNumber}-${attendeeEmail}-${Date.now()}`
}

export async function createOrder(orderData: {
  eventId: string
  ticketTypeId: string
  buyerName: string
  buyerEmail: string
  buyerPhone: string
  withTransport: boolean
  totalAmount: number
  couponCode?: string
}): Promise<{ order: Order; attendee: Attendee; error?: string } | null> {
  const supabase = await createServerClient()

  // STEP 1: Validate unified quota (12 people total)
  // Get event capacity
  const { data: event, error: eventError } = await supabase
    .from("events")
    .select("capacity")
    .eq("id", orderData.eventId)
    .single()

  if (eventError || !event) {
    console.error("[v0] Error fetching event:", eventError)
    return null
  }

  // Get all tickets for this event and sum the sold count
  const { data: tickets, error: ticketsError } = await supabase
    .from("ticket_types")
    .select("sold")
    .eq("event_id", orderData.eventId)

  if (ticketsError) {
    console.error("[v0] Error fetching tickets:", ticketsError)
    return null
  }

  const totalSold = tickets?.reduce((sum, ticket) => sum + (ticket.sold || 0), 0) || 0

  // Validate capacity
  if (totalSold >= event.capacity) {
    console.log("[v0] Event sold out:", { totalSold, capacity: event.capacity })
    return { order: null as any, attendee: null as any, error: "Evento agotado. No quedan cupos disponibles." }
  }

  const orderNumber = generateOrderNumber()

  // Create order
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      order_number: orderNumber,
      event_id: orderData.eventId,
      ticket_type_id: orderData.ticketTypeId,
      buyer_name: orderData.buyerName,
      buyer_email: orderData.buyerEmail,
      buyer_phone: orderData.buyerPhone,
      with_transport: orderData.withTransport,
      total_amount: orderData.totalAmount,
      status: "pending",
      coupon_code: orderData.couponCode || null,
    })
    .select()
    .single()

  if (orderError || !order) {
    console.error("[v0] Error creating order:", orderError)
    return null
  }

  // Create attendee
  const qrCode = generateQRCode(orderNumber, orderData.buyerEmail)

  const { data: attendee, error: attendeeError } = await supabase
    .from("attendees")
    .insert({
      order_id: order.id,
      event_id: orderData.eventId,
      ticket_type_id: orderData.ticketTypeId,
      name: orderData.buyerName,
      email: orderData.buyerEmail,
      phone: orderData.buyerPhone,
      with_transport: orderData.withTransport,
      qr_code: qrCode,
    })
    .select()
    .single()

  if (attendeeError || !attendee) {
    console.error("[v0] Error creating attendee:", attendeeError)
    // Rollback order creation
    await supabase.from("orders").delete().eq("id", order.id)
    return null
  }

  // Increment sold count
  await supabase.rpc("increment_ticket_sold", { ticket_id: orderData.ticketTypeId })

  return { order, attendee }
}

export async function getOrderByNumber(orderNumber: string): Promise<Order | null> {
  const supabase = await createServerClient()

  const { data, error } = await supabase.from("orders").select("*").eq("order_number", orderNumber).single()

  if (error) {
    console.error("[v0] Error fetching order:", error)
    return null
  }

  return data
}

export async function getAllOrders(): Promise<Order[]> {
  const supabase = await createServerClient()

  const { data, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false })

  if (error) {
    console.error("[v0] Error fetching orders:", error)
    return []
  }

  return data || []
}

export async function updateOrderStatus(id: string, status: "paid" | "pending" | "cancelled"): Promise<Order | null> {
  const supabase = await createServerClient()

  const { data, error } = await supabase.from("orders").update({ status }).eq("id", id).select().single()

  if (error) {
    console.error("[v0] Error updating order status:", error)
    return null
  }

  return data
}
