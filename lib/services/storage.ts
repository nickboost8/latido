// LocalStorage Service for Admin Data
const STORAGE_KEYS = {
  EVENT: "latido_event",
  TICKETS: "latido_tickets",
  ORDERS: "latido_orders",
  ATTENDEES: "latido_attendees",
  COUPONS: "latido_coupons",
  ADMIN_USER: "latido_admin_user",
  ADMIN_SESSION: "latido_admin_session",
} as const

export class StorageService {
  static get<T>(key: string): T | null {
    if (typeof window === "undefined") return null
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error("[v0] Storage get error:", error)
      return null
    }
  }

  static set<T>(key: string, value: T): void {
    if (typeof window === "undefined") return
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error("[v0] Storage set error:", error)
    }
  }

  static remove(key: string): void {
    if (typeof window === "undefined") return
    try {
      localStorage.removeItem(key)
    } catch (error) {
      console.error("[v0] Storage remove error:", error)
    }
  }

  static clear(): void {
    if (typeof window === "undefined") return
    try {
      Object.values(STORAGE_KEYS).forEach((key) => {
        localStorage.removeItem(key)
      })
    } catch (error) {
      console.error("[v0] Storage clear error:", error)
    }
  }
}

export { STORAGE_KEYS }
