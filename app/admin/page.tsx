"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/client"
import type { Event, TicketType } from "@/lib/types/database"
import { DollarSign, ShoppingCart, Users, TrendingUp, AlertCircle, Ticket } from "lucide-react"
import { motion } from "framer-motion"

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    revenue: 0,
    orders: 0,
    attendees: 0,
    checkedIn: 0,
    ticketsSold: {} as Record<string, number>,
  })
  const [event, setEvent] = useState<Event | null>(null)
  const [tickets, setTickets] = useState<TicketType[]>([])
  const [lowQuotaWarnings, setLowQuotaWarnings] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const supabase = createClient()

      const { data: eventData } = await supabase
        .from("events")
        .select("*")
        .eq("active", true)
        .order("date", { ascending: true })
        .limit(1)
        .single()

      if (eventData) {
        setEvent(eventData)

        const { data: ticketsData } = await supabase
          .from("ticket_types")
          .select("*")
          .eq("event_id", eventData.id)
          .order("price_without_transport", { ascending: true })

        if (ticketsData) {
          setTickets(ticketsData)

          const warnings: string[] = []
          ticketsData.forEach((ticket) => {
            const remaining = ticket.quota - ticket.sold
            const percentageRemaining = (remaining / ticket.quota) * 100

            if (percentageRemaining <= 20 && percentageRemaining > 0) {
              warnings.push(`${ticket.name}: Solo quedan ${remaining} cupos`)
            } else if (remaining === 0) {
              warnings.push(`${ticket.name}: AGOTADO`)
            }
          })
          setLowQuotaWarnings(warnings)
        }

        const { data: orders } = await supabase.from("orders").select("*").eq("event_id", eventData.id)

        const { data: attendees } = await supabase.from("attendees").select("*").eq("event_id", eventData.id)

        if (orders && attendees) {
          const paidOrders = orders.filter((o) => o.status === "paid")
          const revenue = paidOrders.reduce((sum, order) => sum + Number(order.total_amount), 0)
          const checkedIn = attendees.filter((a) => a.checked_in).length

          const ticketsSold =
            ticketsData?.reduce(
              (acc, ticket) => {
                acc[ticket.name] = ticket.sold
                return acc
              },
              {} as Record<string, number>,
            ) || {}

          setStats({
            revenue,
            orders: paidOrders.length,
            attendees: attendees.length,
            checkedIn,
            ticketsSold,
          })
        }
      }
    } catch (error) {
      console.error("[v0] Error loading dashboard data:", error)
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const statCards = [
    {
      title: "Ingresos Totales",
      value: formatCurrency(stats.revenue),
      icon: DollarSign,
      color: "text-green-500",
    },
    {
      title: "Ventas Confirmadas",
      value: stats.orders.toString(),
      icon: ShoppingCart,
      color: "text-primary",
    },
    {
      title: "Asistentes Registrados",
      value: stats.attendees.toString(),
      icon: Users,
      color: "text-blue-500",
    },
    {
      title: "Check-ins Realizados",
      value: stats.checkedIn.toString(),
      icon: TrendingUp,
      color: "text-purple-500",
    },
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Cargando dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Alerts */}
      {lowQuotaWarnings.length > 0 && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="glass p-4 border-amber-500/50 bg-amber-500/10">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold mb-2">Alertas de Cupos</h3>
                <ul className="space-y-1 text-sm">
                  {lowQuotaWarnings.map((warning, index) => (
                    <li key={index}>{warning}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Event Info */}
      {event && (
        <Card className="glass p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="font-serif text-2xl mb-1">{event.name}</h2>
              <p className="text-muted-foreground">
                {new Date(event.date).toLocaleDateString("es-CO", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Horario</p>
              <p className="font-semibold">
                {event.start_time} - {event.end_time}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Ubicación</p>
              <p className="font-medium">{event.location}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Capacidad Total</p>
              <p className="font-medium">{event.capacity} personas</p>
            </div>
          </div>
        </Card>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="glass p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-secondary/50 ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Tickets Overview */}
      <Card className="glass p-6">
        <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
          <Ticket className="h-5 w-5 text-primary" />
          Ventas por Ticket
        </h3>
        <div className="space-y-4">
          {tickets.map((ticket) => {
            const percentage = (ticket.sold / ticket.quota) * 100
            const remaining = ticket.quota - ticket.sold

            return (
              <div key={ticket.id}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{ticket.name}</span>
                  <span className="text-sm text-muted-foreground">
                    {ticket.sold} / {ticket.quota} vendidos
                  </span>
                </div>
                <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className={`absolute inset-y-0 left-0 rounded-full ${
                      percentage >= 90 ? "bg-red-500" : percentage >= 70 ? "bg-amber-500" : "bg-primary"
                    }`}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {remaining > 0 ? `${remaining} cupos disponibles` : "AGOTADO"}
                </p>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
