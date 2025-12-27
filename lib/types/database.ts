// Database types matching Supabase schema
export interface Database {
  public: {
    Tables: {
      events: {
        Row: Event
        Insert: Omit<Event, "id" | "created_at" | "updated_at">
        Update: Partial<Omit<Event, "id" | "created_at">>
      }
      ticket_types: {
        Row: TicketType
        Insert: Omit<TicketType, "id" | "created_at" | "updated_at">
        Update: Partial<Omit<TicketType, "id" | "created_at">>
      }
      orders: {
        Row: Order
        Insert: Omit<Order, "id" | "created_at" | "updated_at">
        Update: Partial<Omit<Order, "id" | "created_at">>
      }
      attendees: {
        Row: Attendee
        Insert: Omit<Attendee, "id" | "created_at">
        Update: Partial<Omit<Attendee, "id" | "created_at">>
      }
      coupons: {
        Row: Coupon
        Insert: Omit<Coupon, "id" | "created_at" | "updated_at">
        Update: Partial<Omit<Coupon, "id" | "created_at">>
      }
      media_assets: {
        Row: MediaAsset
        Insert: Omit<MediaAsset, "id" | "created_at" | "updated_at">
        Update: Partial<Omit<MediaAsset, "id" | "created_at">>
      }
      content_sections: {
        Row: ContentSection
        Insert: Omit<ContentSection, "id" | "created_at" | "updated_at">
        Update: Partial<Omit<ContentSection, "id" | "created_at">>
      }
    }
  }
}

export interface Event {
  id: string
  name: string
  date: string
  start_time: string
  end_time: string
  location: string
  exact_location: string | null
  description: string
  capacity: number
  includes: string[]
  rules: string[]
  active: boolean
  created_at: string
  updated_at: string
}

export interface TicketType {
  id: string
  event_id: string
  name: string
  description: string
  price_without_transport: number
  price_with_transport: number
  quota: number
  sold: number
  active: boolean
  includes_transport: boolean
  includes_parking: boolean
  features: string[]
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  order_number: string
  event_id: string
  ticket_type_id: string
  buyer_name: string
  buyer_email: string
  buyer_phone: string
  with_transport: boolean
  total_amount: number
  status: "paid" | "pending" | "cancelled"
  payment_method: string | null
  coupon_code: string | null
  created_at: string
  updated_at: string
}

export interface Attendee {
  id: string
  order_id: string
  event_id: string
  ticket_type_id: string
  name: string
  email: string
  phone: string
  with_transport: boolean
  checked_in: boolean
  check_in_time: string | null
  qr_code: string
  created_at: string
}

export interface Coupon {
  id: string
  code: string
  type: "percentage" | "fixed"
  value: number
  max_uses: number
  current_uses: number
  valid_from: string
  valid_until: string
  active: boolean
  created_at: string
  updated_at: string
}

export interface MediaAsset {
  id: string
  key: string
  type: "video" | "image" | "audio"
  url: string
  alt_text: string | null
  active: boolean
  created_at: string
  updated_at: string
}

export interface ContentSection {
  id: string
  section_key: string
  title: string | null
  content: any // JSONB
  active: boolean
  created_at: string
  updated_at: string
}
