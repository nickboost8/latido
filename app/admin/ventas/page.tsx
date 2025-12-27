"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { OrderService } from "@/lib/services/order-service"
import { TicketService } from "@/lib/services/ticket-service"
import type { Order, TicketType } from "@/lib/types/admin"
import { Download, Search, Eye } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { OrderDetailModal } from "@/components/admin/order-detail-modal"

export default function AdminVentasPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [tickets, setTickets] = useState<TicketType[]>([])
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [ticketFilter, setTicketFilter] = useState("all")
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  useEffect(() => {
    loadData()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [orders, searchTerm, statusFilter, ticketFilter])

  const loadData = () => {
    const ordersData = OrderService.getOrders()
    const ticketsData = TicketService.getTickets()
    setOrders(ordersData)
    setTickets(ticketsData)
  }

  const applyFilters = () => {
    let filtered = [...orders]

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (order) =>
          order.buyerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.buyerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.buyerPhone.includes(searchTerm) ||
          order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((order) => order.status === statusFilter)
    }

    // Ticket filter
    if (ticketFilter !== "all") {
      filtered = filtered.filter((order) => order.ticketTypeId === ticketFilter)
    }

    setFilteredOrders(filtered)
  }

  const handleExportCSV = () => {
    const headers = ["Nro. Orden", "Fecha", "Comprador", "Email", "WhatsApp", "Ticket", "Transporte", "Total", "Estado"]
    const rows = filteredOrders.map((order) => {
      const ticket = tickets.find((t) => t.id === order.ticketTypeId)
      return [
        order.orderNumber,
        new Date(order.createdAt).toLocaleDateString("es-CO"),
        order.buyerName,
        order.buyerEmail,
        order.buyerPhone,
        ticket?.name || "",
        order.withTransport ? "Sí" : "No",
        order.totalAmount,
        order.status,
      ]
    })

    const csv = [headers, ...rows].map((row) => row.join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `ventas-latido-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const getStatusBadge = (status: Order["status"]) => {
    const variants = {
      paid: { variant: "default" as const, label: "Pagado", className: "bg-green-500/20 text-green-500" },
      pending: { variant: "secondary" as const, label: "Pendiente", className: "bg-amber-500/20 text-amber-500" },
      cancelled: { variant: "destructive" as const, label: "Cancelado", className: "bg-red-500/20 text-red-500" },
    }

    const config = variants[status]
    return (
      <Badge variant={config.variant} className={config.className}>
        {config.label}
      </Badge>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-2xl mb-1">Ventas y Compras</h2>
          <p className="text-muted-foreground">Administra todas las transacciones del evento</p>
        </div>
        <Button onClick={handleExportCSV} disabled={filteredOrders.length === 0}>
          <Download className="h-4 w-4 mr-2" />
          Exportar CSV
        </Button>
      </div>

      {/* Filters */}
      <Card className="glass p-4">
        <div className="grid md:grid-cols-4 gap-4">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre, email, teléfono o número de orden..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 bg-secondary/50"
            />
          </div>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="bg-secondary/50">
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los estados</SelectItem>
              <SelectItem value="paid">Pagado</SelectItem>
              <SelectItem value="pending">Pendiente</SelectItem>
              <SelectItem value="cancelled">Cancelado</SelectItem>
            </SelectContent>
          </Select>

          <Select value={ticketFilter} onValueChange={setTicketFilter}>
            <SelectTrigger className="bg-secondary/50">
              <SelectValue placeholder="Ticket" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los tickets</SelectItem>
              {tickets.map((ticket) => (
                <SelectItem key={ticket.id} value={ticket.id}>
                  {ticket.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Results */}
      {filteredOrders.length === 0 ? (
        <Card className="glass p-12 text-center">
          <p className="text-muted-foreground">
            {orders.length === 0 ? "No hay ventas registradas aún" : "No se encontraron resultados"}
          </p>
        </Card>
      ) : (
        <Card className="glass overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-primary/20">
                <tr className="text-left">
                  <th className="p-4 font-semibold">Orden</th>
                  <th className="p-4 font-semibold">Fecha</th>
                  <th className="p-4 font-semibold">Comprador</th>
                  <th className="p-4 font-semibold">Ticket</th>
                  <th className="p-4 font-semibold">Transporte</th>
                  <th className="p-4 font-semibold">Total</th>
                  <th className="p-4 font-semibold">Estado</th>
                  <th className="p-4 font-semibold">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => {
                  const ticket = tickets.find((t) => t.id === order.ticketTypeId)
                  return (
                    <tr key={order.id} className="border-b border-primary/10 hover:bg-secondary/30 transition-colors">
                      <td className="p-4">
                        <span className="font-mono text-sm">{order.orderNumber}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-sm">
                          {new Date(order.createdAt).toLocaleDateString("es-CO", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      </td>
                      <td className="p-4">
                        <div>
                          <p className="font-medium text-sm">{order.buyerName}</p>
                          <p className="text-xs text-muted-foreground">{order.buyerPhone}</p>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="text-sm">{ticket?.name}</span>
                      </td>
                      <td className="p-4">
                        <Badge variant="outline" className={order.withTransport ? "bg-primary/10" : ""}>
                          {order.withTransport ? "Sí" : "No"}
                        </Badge>
                      </td>
                      <td className="p-4">
                        <span className="font-semibold text-sm">{formatCurrency(order.totalAmount)}</span>
                      </td>
                      <td className="p-4">{getStatusBadge(order.status)}</td>
                      <td className="p-4">
                        <Button variant="ghost" size="sm" onClick={() => setSelectedOrder(order)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {selectedOrder && (
        <OrderDetailModal
          order={selectedOrder}
          ticket={tickets.find((t) => t.id === selectedOrder.ticketTypeId) || null}
          onClose={() => setSelectedOrder(null)}
          onUpdate={() => {
            loadData()
            setSelectedOrder(null)
          }}
        />
      )}
    </div>
  )
}
