"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { TicketService } from "@/lib/services/ticket-service"
import type { TicketType } from "@/lib/types/admin"

interface TicketModalProps {
  ticket: TicketType | null
  onClose: (saved: boolean) => void
}

export function TicketModal({ ticket, onClose }: TicketModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    priceWithoutTransport: 0,
    priceWithTransport: 0,
    quota: 0,
    active: true,
    includesTransport: false,
    includesParking: true,
    features: [""],
  })

  useEffect(() => {
    if (ticket) {
      setFormData({
        name: ticket.name,
        description: ticket.description,
        priceWithoutTransport: ticket.priceWithoutTransport,
        priceWithTransport: ticket.priceWithTransport,
        quota: ticket.quota,
        active: ticket.active,
        includesTransport: ticket.includesTransport,
        includesParking: ticket.includesParking,
        features: ticket.features,
      })
    }
  }, [ticket])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (ticket) {
      TicketService.updateTicket(ticket.id, formData)
    } else {
      TicketService.createTicket(formData)
    }

    onClose(true)
  }

  const handleFeatureChange = (index: number, value: string) => {
    const newFeatures = [...formData.features]
    newFeatures[index] = value
    setFormData({ ...formData, features: newFeatures })
  }

  const addFeature = () => {
    setFormData({ ...formData, features: [...formData.features, ""] })
  }

  const removeFeature = (index: number) => {
    const newFeatures = formData.features.filter((_, i) => i !== index)
    setFormData({ ...formData, features: newFeatures })
  }

  return (
    <Dialog open={true} onOpenChange={() => onClose(false)}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto glass">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">{ticket ? "Editar Ticket" : "Crear Ticket"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nombre</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="bg-secondary/50"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descripción</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="bg-secondary/50 resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="priceWithout">Precio sin transporte</Label>
              <Input
                id="priceWithout"
                type="number"
                value={formData.priceWithoutTransport}
                onChange={(e) => setFormData({ ...formData, priceWithoutTransport: Number.parseInt(e.target.value) })}
                required
                className="bg-secondary/50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="priceWith">Precio con transporte</Label>
              <Input
                id="priceWith"
                type="number"
                value={formData.priceWithTransport}
                onChange={(e) => setFormData({ ...formData, priceWithTransport: Number.parseInt(e.target.value) })}
                required
                className="bg-secondary/50"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="quota">Cupo disponible</Label>
            <Input
              id="quota"
              type="number"
              value={formData.quota}
              onChange={(e) => setFormData({ ...formData, quota: Number.parseInt(e.target.value) })}
              required
              className="bg-secondary/50"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Checkbox
                id="active"
                checked={formData.active}
                onCheckedChange={(checked) => setFormData({ ...formData, active: checked as boolean })}
              />
              <Label htmlFor="active" className="cursor-pointer">
                Ticket activo
              </Label>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox
                id="includesParking"
                checked={formData.includesParking}
                onCheckedChange={(checked) => setFormData({ ...formData, includesParking: checked as boolean })}
              />
              <Label htmlFor="includesParking" className="cursor-pointer">
                Incluye parqueadero
              </Label>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Características incluidas</Label>
            <div className="space-y-2">
              {formData.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    value={feature}
                    onChange={(e) => handleFeatureChange(index, e.target.value)}
                    placeholder="Ej: Música en vivo"
                    className="bg-secondary/50"
                  />
                  <Button type="button" variant="ghost" size="sm" onClick={() => removeFeature(index)}>
                    Eliminar
                  </Button>
                </div>
              ))}
              <Button type="button" variant="outline" size="sm" onClick={addFeature}>
                Agregar característica
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4">
            <Button type="submit" size="lg" className="flex-1">
              {ticket ? "Guardar Cambios" : "Crear Ticket"}
            </Button>
            <Button type="button" variant="outline" size="lg" onClick={() => onClose(false)}>
              Cancelar
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
