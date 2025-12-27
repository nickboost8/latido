"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { OrderService } from "@/lib/services/order-service"
import type { Order, TicketType } from "@/lib/types/admin"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, Mail, Phone, Ticket, Bus, DollarSign } from "lucide-react"

interface OrderDetailModalProps {
  order: Order
  ticket: TicketType | null
  onClose: () => void
  onUpdate: () => void
}

export function OrderDetailModal({ order, ticket, onClose, onUpdate }: OrderDetailModalProps) {
  const [status, setStatus] = useState(order.status)

  const handleUpdateStatus = () => {
    OrderService.updateOrder(order.id, { status })
    onUpdate()
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-lg glass">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">Detalle de Compra</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Número de orden</p>
            <p className="font-mono font-semibold text-lg">{order.orderNumber}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1 flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Fecha de compra
              </p>
              <p className="font-medium">
                {new Date(order.createdAt).toLocaleDateString("es-CO", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-1 flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Total
              </p>
              <p className="font-semibold text-lg text-primary">{formatCurrency(order.totalAmount)}</p>
            </div>
          </div>

          <div className="border-t border-primary/20 pt-4">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <User className="h-4 w-4" />
              Datos del comprador
            </h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span>{order.buyerName}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{order.buyerEmail}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{order.buyerPhone}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-primary/20 pt-4">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Ticket className="h-4 w-4" />
              Detalle del ticket
            </h3>
            <div className="bg-secondary/30 rounded-lg p-4 space-y-2">
              <p className="font-medium">{ticket?.name}</p>
              <div className="flex items-center gap-2">
                <Bus className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  Transporte: <Badge variant="outline">{order.withTransport ? "Incluido" : "No incluido"}</Badge>
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-primary/20 pt-4">
            <h3 className="font-semibold mb-3">Cambiar estado</h3>
            <Select value={status} onValueChange={(value) => setStatus(value as Order["status"])}>
              <SelectTrigger className="bg-secondary/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="paid">Pagado</SelectItem>
                <SelectItem value="pending">Pendiente</SelectItem>
                <SelectItem value="cancelled">Cancelado</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-3">
            <Button onClick={handleUpdateStatus} disabled={status === order.status} className="flex-1">
              Guardar Cambios
            </Button>
            <Button variant="outline" onClick={onClose}>
              Cerrar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
