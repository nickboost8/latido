// Initialize all data on first load
import { EventService } from "./event-service"
import { TicketService } from "./ticket-service"

export function initializeData() {
  if (typeof window === "undefined") return

  EventService.initializeEvent()
  TicketService.initializeTickets()
}
