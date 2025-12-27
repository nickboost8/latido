import type { TicketType } from "@/lib/types/admin"
import { StorageService, STORAGE_KEYS } from "./storage"

export class TicketService {
  static getTickets(): TicketType[] {
    return StorageService.get<TicketType[]>(STORAGE_KEYS.TICKETS) || []
  }

  static getTicketById(id: string): TicketType | null {
    const tickets = this.getTickets()
    return tickets.find((t) => t.id === id) || null
  }

  static createTicket(ticket: Omit<TicketType, "id" | "sold" | "createdAt" | "updatedAt">): TicketType {
    const tickets = this.getTickets()
    const newTicket: TicketType = {
      ...ticket,
      id: `ticket-${Date.now()}`,
      sold: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    tickets.push(newTicket)
    StorageService.set(STORAGE_KEYS.TICKETS, tickets)
    return newTicket
  }

  static updateTicket(id: string, updates: Partial<TicketType>): TicketType {
    const tickets = this.getTickets()
    const index = tickets.findIndex((t) => t.id === id)
    if (index === -1) throw new Error("Ticket not found")

    tickets[index] = {
      ...tickets[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    }

    StorageService.set(STORAGE_KEYS.TICKETS, tickets)
    return tickets[index]
  }

  static deleteTicket(id: string): void {
    const tickets = this.getTickets().filter((t) => t.id !== id)
    StorageService.set(STORAGE_KEYS.TICKETS, tickets)
  }

  static incrementSold(id: string): void {
    const ticket = this.getTicketById(id)
    if (!ticket) return
    this.updateTicket(id, { sold: ticket.sold + 1 })
  }

  static initializeTickets(): TicketType[] {
    const existing = this.getTickets()
    if (existing.length > 0) return existing

    const tickets: TicketType[] = [
      {
        id: "latido",
        name: "Entrada Latido",
        description: "La experiencia completa para conectar con caballos, música y cacao.",
        priceWithoutTransport: 80000,
        priceWithTransport: 110000,
        quota: 70,
        sold: 0,
        active: true,
        includesTransport: false,
        includesParking: true,
        features: [
          "Interacción guiada con caballos",
          "Demostración completa",
          "Música instrumental en vivo",
          "Comida deliciosa incluida",
          "Compartir de cacao",
          "Parqueadero incluido",
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: "cercano",
        name: "Latido Cercano",
        description: "Todo lo anterior más acompañamiento personal con caballos y Alejandro Martínez.",
        priceWithoutTransport: 120000,
        priceWithTransport: 150000,
        quota: 30,
        sold: 0,
        active: true,
        includesTransport: false,
        includesParking: true,
        features: [
          "Todo lo de Entrada Latido",
          "Acompañamiento personal con caballos",
          "Tiempo uno a uno con Alejandro",
          "Grupo reducido",
          "Experiencia más íntima",
          "Parqueadero incluido",
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ]

    StorageService.set(STORAGE_KEYS.TICKETS, tickets)
    return tickets
  }
}
