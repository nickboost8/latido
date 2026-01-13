"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Bus, AlertCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import type { TicketType } from "@/lib/types/database"

interface TicketsSectionProps {
  tickets: TicketType[]
  eventId: string
  eventCapacity?: number
}

export function TicketsSection({ tickets, eventId, eventCapacity = 100 }: TicketsSectionProps) {
  const router = useRouter()
  const [transportSelections, setTransportSelections] = useState<Record<string, boolean>>({})

  // Calculate total sold across all tickets (unified quota)
  const totalSold = tickets.reduce((sum, ticket) => sum + ticket.sold, 0)
  const available = eventCapacity - totalSold
  const isSoldOut = available <= 0

  const handleTransportToggle = (ticketId: string) => {
    setTransportSelections((prev) => ({
      ...prev,
      [ticketId]: !prev[ticketId],
    }))
  }

  const handleBuyTicket = (ticket: TicketType) => {
    const withTransport = transportSelections[ticket.id] || false
    const price = withTransport ? ticket.price_with_transport : ticket.price_without_transport

    router.push(
      `/checkout?ticket=${ticket.id}&event=${eventId}&transport=${withTransport}&price=${price}&name=${encodeURIComponent(ticket.name)}`,
    )
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const getAvailability = (ticket: TicketType) => {
    const available = ticket.quota - ticket.sold
    const percentage = (available / ticket.quota) * 100

    if (available === 0) return { label: "Agotado", color: "text-red-500", showWarning: false }
    if (percentage <= 10) return { label: `Solo ${available} cupos`, color: "text-red-500", showWarning: true }
    if (percentage <= 30)
      return { label: `${available} cupos disponibles`, color: "text-yellow-500", showWarning: true }
    return { label: `${available} cupos disponibles`, color: "text-green-500", showWarning: false }
  }

  if (tickets.length === 0) {
    return (
      <section id="tickets" className="py-24 px-4 bg-gradient-to-b from-background to-black/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-serif text-2xl mb-2">No hay tickets disponibles</h3>
            <p className="text-muted-foreground">Los tickets se publicarán pronto</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="tickets" className="py-24 px-4 bg-gradient-to-b from-background to-black/50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl mb-4">Reserva tu cupo</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Dos experiencias para conectar con los caballos. Elige según tu nivel.
          </p>
          {/* Global availability indicator */}
          <div className="mt-6">
            <Badge
              variant="outline"
              className={`px-4 py-2 text-base ${
                isSoldOut
                  ? "border-red-500 text-red-500"
                  : available <= 3
                    ? "border-yellow-500 text-yellow-500"
                    : "border-green-500 text-green-500"
              }`}
            >
              {isSoldOut ? "Evento agotado" : `${available} de ${eventCapacity} cupos disponibles`}
            </Badge>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {tickets.map((ticket, index) => {
            const availability = getAvailability(ticket)
            const isAvailable = !isSoldOut // Use global availability
            const isPopular = index === 1 // Second ticket is popular
            const hasTransportOption = ticket.price_with_transport > ticket.price_without_transport

            return (
              <motion.div
                key={ticket.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  className={`glass p-8 h-full flex flex-col relative ${
                    isPopular ? "border-primary/50 ring-2 ring-primary/20" : ""
                  } ${!isAvailable ? "opacity-60" : ""}`}
                >
                  {isPopular && isAvailable && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                      Más elegido
                    </Badge>
                  )}

                  <div className="mb-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-serif text-3xl">{ticket.name}</h3>
                      {availability.showWarning && (
                        <Badge variant="outline" className={`${availability.color} border-current`}>
                          {availability.label}
                        </Badge>
                      )}
                    </div>
                    <p className="text-muted-foreground text-sm">{ticket.description}</p>
                  </div>

                  {/* Transport Toggle - only show if transport option is available */}
                  {isAvailable && hasTransportOption && (
                    <div className="mb-6">
                      <button
                        onClick={() => handleTransportToggle(ticket.id)}
                        className={`w-full p-4 rounded-lg border-2 transition-all ${
                          transportSelections[ticket.id]
                            ? "border-primary bg-primary/10"
                            : "border-border bg-secondary/30"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              transportSelections[ticket.id] ? "border-primary bg-primary" : "border-muted-foreground"
                            }`}
                          >
                            {transportSelections[ticket.id] && <Check className="h-3 w-3 text-primary-foreground" />}
                          </div>
                          <Bus className="h-5 w-5 text-primary" />
                          <span className="font-medium">Transporte incluido</span>
                        </div>
                      </button>
                    </div>
                  )}

                  {/* Price */}
                  <div className="mb-6">
                    <div className="text-4xl font-bold text-primary">
                      {formatPrice(
                        transportSelections[ticket.id] ? ticket.price_with_transport : ticket.price_without_transport,
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {transportSelections[ticket.id] ? "Con transporte" : "Sin transporte"}
                    </p>
                    {!isAvailable && (
                      <Badge variant="outline" className="mt-2 text-red-500 border-red-500">
                        Agotado
                      </Badge>
                    )}
                  </div>

                  {/* Features */}
                  <div className="flex-1 mb-6 space-y-3">
                    {ticket.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={() => handleBuyTicket(ticket)}
                    size="lg"
                    disabled={!isAvailable}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                  >
                    {isAvailable ? "Comprar ahora" : "Agotado"}
                  </Button>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
