"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import type { TicketType } from "@/lib/types/database"
import { Plus, Edit, Trash2 } from "lucide-react"
import { motion } from "framer-motion"
import { TicketModal } from "@/components/admin/ticket-modal"

export default function AdminTicketsPage() {
  const [tickets, setTickets] = useState<TicketType[]>([])
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTicket, setEditingTicket] = useState<TicketType | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadTickets()
  }, [])

  const loadTickets = async () => {
    try {
      const supabase = createClient()

      // Get active event first
      const { data: event } = await supabase
        .from("events")
        .select("id")
        .eq("active", true)
        .order("date", { ascending: true })
        .limit(1)
        .single()

      if (event) {
        const { data, error } = await supabase
          .from("ticket_types")
          .select("*")
          .eq("event_id", event.id)
          .order("price_without_transport", { ascending: true })

        if (error) {
          console.error("[v0] Error loading tickets:", error)
        } else {
          setTickets(data || [])
        }
      }
    } catch (error) {
      console.error("[v0] Exception loading tickets:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = () => {
    setEditingTicket(null)
    setModalOpen(true)
  }

  const handleEdit = (ticket: TicketType) => {
    setEditingTicket(ticket)
    setModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (confirm("¿Estás seguro de eliminar este ticket?")) {
      try {
        const supabase = createClient()
        const { error } = await supabase.from("ticket_types").delete().eq("id", id)

        if (error) {
          console.error("[v0] Error deleting ticket:", error)
          alert("Error al eliminar el ticket")
        } else {
          loadTickets()
        }
      } catch (error) {
        console.error("[v0] Exception deleting ticket:", error)
        alert("Error al eliminar el ticket")
      }
    }
  }

  const handleModalClose = (saved: boolean) => {
    setModalOpen(false)
    setEditingTicket(null)
    if (saved) {
      loadTickets()
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-CR", {
      style: "currency",
      currency: "CRC",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Cargando tickets...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-2xl mb-1">Gestión de Tickets</h2>
          <p className="text-muted-foreground">Administra los tipos de entradas disponibles</p>
        </div>
        <Button onClick={handleCreate}>
          <Plus className="h-4 w-4 mr-2" />
          Crear Ticket
        </Button>
      </div>

      {tickets.length === 0 ? (
        <Card className="glass p-12 text-center">
          <p className="text-muted-foreground mb-4">No hay tickets creados aún</p>
          <Button onClick={handleCreate} variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Crear primer ticket
          </Button>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {tickets.map((ticket, index) => {
            const percentage = (ticket.sold / ticket.quota) * 100
            const remaining = ticket.quota - ticket.sold

            return (
              <motion.div
                key={ticket.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="glass p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-serif text-xl mb-1">{ticket.name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{ticket.description}</p>
                    </div>
                    <div
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        ticket.active ? "bg-green-500/20 text-green-500" : "bg-gray-500/20 text-gray-500"
                      }`}
                    >
                      {ticket.active ? "Activo" : "Inactivo"}
                    </div>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Sin transporte</span>
                      <span className="font-semibold">{formatCurrency(Number(ticket.price_without_transport))}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Con transporte</span>
                      <span className="font-semibold">{formatCurrency(Number(ticket.price_with_transport))}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2 text-sm">
                      <span className="text-muted-foreground">Vendidos</span>
                      <span className="font-medium">
                        {ticket.sold} / {ticket.quota}
                      </span>
                    </div>
                    <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className={`absolute inset-y-0 left-0 rounded-full ${
                          percentage >= 90 ? "bg-red-500" : percentage >= 70 ? "bg-amber-500" : "bg-primary"
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {remaining > 0 ? `${remaining} cupos disponibles` : "AGOTADO"}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-4 border-t border-border">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 bg-transparent"
                      onClick={() => handleEdit(ticket)}
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Editar
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleDelete(ticket.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      )}

      {modalOpen && <TicketModal ticket={editingTicket} onClose={handleModalClose} />}
    </div>
  )
}
