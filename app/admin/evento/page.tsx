"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { EventService } from "@/lib/services/event-service"
import type { Event } from "@/lib/types/admin"
import { Check, MapPin, Calendar, Clock } from "lucide-react"
import { motion } from "framer-motion"

export default function AdminEventPage() {
  const [event, setEvent] = useState<Event | null>(null)
  const [formData, setFormData] = useState<Partial<Event>>({})
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const eventData = EventService.getEvent()
    if (eventData) {
      setEvent(eventData)
      setFormData(eventData)
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!event) return

    const updated = EventService.updateEvent(formData)
    setEvent(updated)
    setSaved(true)

    setTimeout(() => setSaved(false), 3000)
  }

  const handleChange = (field: keyof Event, value: string | number | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (!event) {
    return <div>Cargando...</div>
  }

  return (
    <div className="max-w-4xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="glass p-8">
          <div className="mb-6">
            <h2 className="font-serif text-2xl mb-2">Configuración del Evento</h2>
            <p className="text-muted-foreground">Administra los detalles principales de LATIDO</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre del Evento</Label>
                <Input
                  id="name"
                  value={formData.name || ""}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className="bg-secondary/50"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date" className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Fecha
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date || ""}
                    onChange={(e) => handleChange("date", e.target.value)}
                    className="bg-secondary/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location" className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Ubicación
                  </Label>
                  <Input
                    id="location"
                    value={formData.location || ""}
                    onChange={(e) => handleChange("location", e.target.value)}
                    className="bg-secondary/50"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startTime" className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Hora Inicio
                  </Label>
                  <Input
                    id="startTime"
                    type="time"
                    value={formData.startTime || ""}
                    onChange={(e) => handleChange("startTime", e.target.value)}
                    className="bg-secondary/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="endTime">Hora Fin</Label>
                  <Input
                    id="endTime"
                    type="time"
                    value={formData.endTime || ""}
                    onChange={(e) => handleChange("endTime", e.target.value)}
                    className="bg-secondary/50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="capacity">Capacidad Total</Label>
                <Input
                  id="capacity"
                  type="number"
                  value={formData.capacity || ""}
                  onChange={(e) => handleChange("capacity", Number.parseInt(e.target.value))}
                  className="bg-secondary/50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descripción</Label>
                <Textarea
                  id="description"
                  value={formData.description || ""}
                  onChange={(e) => handleChange("description", e.target.value)}
                  rows={4}
                  className="bg-secondary/50 resize-none"
                />
              </div>
            </div>

            {/* Includes */}
            <div className="space-y-2">
              <Label>¿Qué incluye?</Label>
              <div className="space-y-2">
                {formData.includes?.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Input
                      value={item}
                      onChange={(e) => {
                        const newIncludes = [...(formData.includes || [])]
                        newIncludes[index] = e.target.value
                        handleChange("includes", newIncludes)
                      }}
                      className="bg-secondary/50"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        const newIncludes = formData.includes?.filter((_, i) => i !== index)
                        handleChange("includes", newIncludes || [])
                      }}
                    >
                      Eliminar
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    handleChange("includes", [...(formData.includes || []), ""])
                  }}
                >
                  Agregar ítem
                </Button>
              </div>
            </div>

            {/* Rules */}
            <div className="space-y-2">
              <Label>Reglas / Información importante</Label>
              <div className="space-y-2">
                {formData.rules?.map((rule, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Input
                      value={rule}
                      onChange={(e) => {
                        const newRules = [...(formData.rules || [])]
                        newRules[index] = e.target.value
                        handleChange("rules", newRules)
                      }}
                      className="bg-secondary/50"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        const newRules = formData.rules?.filter((_, i) => i !== index)
                        handleChange("rules", newRules || [])
                      }}
                    >
                      Eliminar
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    handleChange("rules", [...(formData.rules || []), ""])
                  }}
                >
                  Agregar regla
                </Button>
              </div>
            </div>

            {/* Submit */}
            <div className="flex items-center gap-4 pt-4">
              <Button type="submit" size="lg" className="min-w-32">
                Guardar Cambios
              </Button>
              {saved && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 text-green-500"
                >
                  <Check className="h-5 w-5" />
                  <span className="text-sm font-medium">Guardado exitosamente</span>
                </motion.div>
              )}
            </div>
          </form>
        </Card>
      </motion.div>
    </div>
  )
}
