import type { Order, Attendee } from "@/lib/types/admin"
import { StorageService, STORAGE_KEYS } from "./storage"
import { TicketService } from "./ticket-service"

export class OrderService {
  static getOrders(): Order[] {
    return StorageService.get<Order[]>(STORAGE_KEYS.ORDERS) || []
  }

  static getOrderById(id: string): Order | null {
    const orders = this.getOrders()
    return orders.find((o) => o.id === id) || null
  }

  static createOrder(orderData: Omit<Order, "id" | "orderNumber" | "createdAt" | "updatedAt">): Order {
    const orders = this.getOrders()
    const orderNumber = `LAT-${Date.now().toString().slice(-8)}`

    const newOrder: Order = {
      ...orderData,
      id: `order-${Date.now()}`,
      orderNumber,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    orders.push(newOrder)
    StorageService.set(STORAGE_KEYS.ORDERS, orders)

    // Create attendee
    if (newOrder.status === "paid") {
      this.createAttendeeFromOrder(newOrder)
      TicketService.incrementSold(newOrder.ticketTypeId)
    }

    return newOrder
  }

  static updateOrder(id: string, updates: Partial<Order>): Order {
    const orders = this.getOrders()
    const index = orders.findIndex((o) => o.id === id)
    if (index === -1) throw new Error("Order not found")

    const oldStatus = orders[index].status
    orders[index] = {
      ...orders[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    }

    StorageService.set(STORAGE_KEYS.ORDERS, orders)

    // Update attendee if status changed to paid
    if (oldStatus !== "paid" && updates.status === "paid") {
      this.createAttendeeFromOrder(orders[index])
      TicketService.incrementSold(orders[index].ticketTypeId)
    }

    return orders[index]
  }

  private static createAttendeeFromOrder(order: Order): void {
    const attendees = StorageService.get<Attendee[]>(STORAGE_KEYS.ATTENDEES) || []

    const attendee: Attendee = {
      id: `attendee-${Date.now()}`,
      orderId: order.id,
      name: order.buyerName,
      email: order.buyerEmail,
      phone: order.buyerPhone,
      ticketTypeId: order.ticketTypeId,
      withTransport: order.withTransport,
      checkedIn: false,
      qrCode: order.orderNumber,
      createdAt: new Date().toISOString(),
    }

    attendees.push(attendee)
    StorageService.set(STORAGE_KEYS.ATTENDEES, attendees)
  }

  static getOrderStats() {
    const orders = this.getOrders()
    const paidOrders = orders.filter((o) => o.status === "paid")

    return {
      total: orders.length,
      paid: paidOrders.length,
      pending: orders.filter((o) => o.status === "pending").length,
      cancelled: orders.filter((o) => o.status === "cancelled").length,
      revenue: paidOrders.reduce((sum, o) => sum + o.totalAmount, 0),
    }
  }
}
