import type { Coupon } from "@/lib/types/admin"
import { StorageService, STORAGE_KEYS } from "./storage"

export class CouponService {
  static getCoupons(): Coupon[] {
    return StorageService.get<Coupon[]>(STORAGE_KEYS.COUPONS) || []
  }

  static getCouponByCode(code: string): Coupon | null {
    const coupons = this.getCoupons()
    return coupons.find((c) => c.code.toUpperCase() === code.toUpperCase()) || null
  }

  static createCoupon(coupon: Omit<Coupon, "id" | "currentUses" | "createdAt" | "updatedAt">): Coupon {
    const coupons = this.getCoupons()

    const newCoupon: Coupon = {
      ...coupon,
      id: `coupon-${Date.now()}`,
      currentUses: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    coupons.push(newCoupon)
    StorageService.set(STORAGE_KEYS.COUPONS, coupons)
    return newCoupon
  }

  static updateCoupon(id: string, updates: Partial<Coupon>): Coupon {
    const coupons = this.getCoupons()
    const index = coupons.findIndex((c) => c.id === id)
    if (index === -1) throw new Error("Coupon not found")

    coupons[index] = {
      ...coupons[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    }

    StorageService.set(STORAGE_KEYS.COUPONS, coupons)
    return coupons[index]
  }

  static deleteCoupon(id: string): void {
    const coupons = this.getCoupons().filter((c) => c.id !== id)
    StorageService.set(STORAGE_KEYS.COUPONS, coupons)
  }

  static incrementUse(code: string): void {
    const coupon = this.getCouponByCode(code)
    if (!coupon) return

    const coupons = this.getCoupons()
    const index = coupons.findIndex((c) => c.id === coupon.id)
    if (index === -1) return

    coupons[index] = {
      ...coupons[index],
      currentUses: coupons[index].currentUses + 1,
      updatedAt: new Date().toISOString(),
    }

    StorageService.set(STORAGE_KEYS.COUPONS, coupons)
  }

  static validateCoupon(code: string): { valid: boolean; message?: string; coupon?: Coupon } {
    const coupon = this.getCouponByCode(code)

    if (!coupon) {
      return { valid: false, message: "Código no válido" }
    }

    if (!coupon.active) {
      return { valid: false, message: "Código inactivo" }
    }

    const now = new Date()
    const validFrom = new Date(coupon.validFrom)
    const validUntil = new Date(coupon.validUntil)

    if (now < validFrom) {
      return { valid: false, message: "Código aún no válido" }
    }

    if (now > validUntil) {
      return { valid: false, message: "Código expirado" }
    }

    if (coupon.currentUses >= coupon.maxUses) {
      return { valid: false, message: "Código agotado" }
    }

    return { valid: true, coupon }
  }
}
