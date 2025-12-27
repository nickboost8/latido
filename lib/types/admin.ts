// Admin Data Types
export interface Event {
  id: string
  name: string
  date: string
  startTime: string
  endTime: string
  location: string
  description: string
  capacity: number
  includes: string[]
  rules: string[]
  active: boolean
  createdAt: string
  updatedAt: string
}

export interface TicketType {
  id: string
  name: string
  description: string
  priceWithoutTransport: number
  priceWithTransport: number
  quota: number
  sold: number
  active: boolean
  includesTransport: boolean
  includesParking: boolean
  features: string[]
  createdAt: string
  updatedAt: string
}

export interface Order {
  id: string
  orderNumber: string
  ticketTypeId: string
  buyerName: string
  buyerEmail: string
  buyerPhone: string
  withTransport: boolean
  totalAmount: number
  status: "paid" | "pending" | "cancelled"
  paymentMethod?: string
  createdAt: string
  updatedAt: string
}

export interface Attendee {
  id: string
  orderId: string
  name: string
  email: string
  phone: string
  ticketTypeId: string
  withTransport: boolean
  checkedIn: boolean
  checkInTime?: string
  qrCode: string
  createdAt: string
}

export interface Coupon {
  id: string
  code: string
  type: "percentage" | "fixed"
  value: number
  maxUses: number
  currentUses: number
  validFrom: string
  validUntil: string
  active: boolean
  createdAt: string
  updatedAt: string
}

export interface AdminUser {
  id: string
  email: string
  name: string
  role: "admin"
  createdAt: string
}

export interface DashboardStats {
  totalSales: number
  totalOrders: number
  totalAttendees: number
  revenue: number
  ticketsSold: Record<string, number>
  salesByDay: { date: string; count: number; revenue: number }[]
}
