import type { AdminUser } from "@/lib/types/admin"
import { StorageService, STORAGE_KEYS } from "./storage"

export class AuthService {
  static login(email: string, password: string): { success: boolean; user?: AdminUser } {
    // Simple demo auth - in production use proper backend auth
    if (email === "admin@latido.com" && password === "latido2026") {
      const user: AdminUser = {
        id: "admin-1",
        email: "admin@latido.com",
        name: "Admin LATIDO",
        role: "admin",
        createdAt: new Date().toISOString(),
      }

      StorageService.set(STORAGE_KEYS.ADMIN_USER, user)
      StorageService.set(STORAGE_KEYS.ADMIN_SESSION, {
        token: `session-${Date.now()}`,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24h
      })

      return { success: true, user }
    }

    return { success: false }
  }

  static logout(): void {
    StorageService.remove(STORAGE_KEYS.ADMIN_USER)
    StorageService.remove(STORAGE_KEYS.ADMIN_SESSION)
  }

  static getCurrentUser(): AdminUser | null {
    return StorageService.get<AdminUser>(STORAGE_KEYS.ADMIN_USER)
  }

  static isAuthenticated(): boolean {
    const session = StorageService.get<{ token: string; expiresAt: string }>(STORAGE_KEYS.ADMIN_SESSION)
    if (!session) return false

    const expiresAt = new Date(session.expiresAt)
    const now = new Date()

    return now < expiresAt
  }
}
