import type { Event } from "@/lib/types/admin"
import { StorageService, STORAGE_KEYS } from "./storage"

export class EventService {
  static getEvent(): Event | null {
    return StorageService.get<Event>(STORAGE_KEYS.EVENT)
  }

  static updateEvent(event: Partial<Event>): Event {
    const current = this.getEvent()
    if (!current) throw new Error("Event not found")

    const updated = {
      ...current,
      ...event,
      updatedAt: new Date().toISOString(),
    }

    StorageService.set(STORAGE_KEYS.EVENT, updated)
    return updated
  }

  static initializeEvent(): Event {
    const existing = this.getEvent()
    if (existing) return existing

    const event: Event = {
      id: "latido-2026",
      name: "LATIDO",
      date: "2026-01-03",
      startTime: "11:00",
      endTime: "20:00",
      location: "Guatavita–Sesquilé",
      description: "Una experiencia de día con caballos, música, comida y cacao.",
      capacity: 100,
      includes: ["Parqueadero incluido", "Comida", "Cacao ceremonial"],
      rules: [
        "El punto exacto se comparte al confirmar compra",
        "Llegar 15 minutos antes",
        "Ropa cómoda y zapatos cerrados",
      ],
      active: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    StorageService.set(STORAGE_KEYS.EVENT, event)
    return event
  }
}
