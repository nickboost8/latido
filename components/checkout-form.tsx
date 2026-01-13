"use client"

import type React from "react"
import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Check, ParkingSquare, Bus } from "lucide-react"
import Link from "next/link"

export function CheckoutForm() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    whatsapp: "",
    document: "",
    acceptTerms: false,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const ticketId = searchParams.get("ticket")
  const ticketName = searchParams.get("name")
  const transport = searchParams.get("transport") === "true"
  const price = searchParams.get("price")
  const eventId = searchParams.get("event") || "00000000-0000-0000-0000-000000000001"

  const formatPrice = (priceStr: string | null) => {
    if (!priceStr) return ""
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(Number.parseInt(priceStr))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!formData.acceptTerms) {
      setError("Debes aceptar los términos y condiciones")
      return
    }

    if (!ticketId || !price) {
      setError("Información del ticket incompleta")
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/orders/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId,
          ticketTypeId: ticketId,
          buyerName: formData.fullName,
          buyerEmail: formData.email,
          buyerPhone: formData.whatsapp,
          withTransport: transport,
          totalAmount: Number.parseInt(price),
        }),
      })

      const data = await response.json()

      if (!response.ok || data.error) {
        throw new Error(data.error || "Error al crear la orden")
      }

      // Redirect to confirmation with order number
      router.push(`/confirmacion?order=${data.orderNumber}`)
    } catch (err) {
      console.error("[v0] Error creating order:", err)
      setError(err instanceof Error ? err.message : "Error al procesar tu compra. Intenta nuevamente.")
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8">
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio
        </Link>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:order-2"
          >
            <Card className="glass p-8 sticky top-8">
              <h2 className="font-serif text-3xl mb-6">Resumen</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-2">{ticketName}</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span>Experiencia completa LATIDO</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ParkingSquare className="h-4 w-4 text-primary" />
                      <span>Parqueadero incluido</span>
                    </div>
                    {transport && (
                      <div className="flex items-center gap-2">
                        <Bus className="h-4 w-4 text-primary" />
                        <span>Transporte desde San José (ida y vuelta)</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-muted-foreground">Entrada</span>
                    <span>{formatPrice(price)}</span>
                  </div>
                  {transport && (
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-muted-foreground">Transporte incluido</span>
                      <Badge variant="outline" className="border-primary/30">
                        Incluido
                      </Badge>
                    </div>
                  )}
                </div>

                <div className="border-t border-border pt-4">
                  <div className="flex justify-between items-center text-xl font-bold">
                    <span>Total</span>
                    <span className="text-primary">{formatPrice(price)}</span>
                  </div>
                </div>

                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                  <p className="text-sm">
                    <strong className="text-primary">Evento:</strong> 22 de febrero 2025
                    <br />
                    <strong className="text-primary">Ubicación:</strong> Escazú, San José
                    <br />
                    <span className="text-xs text-muted-foreground">Punto exacto se comparte al confirmar pago</span>
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Checkout Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:order-1"
          >
            <Card className="glass p-8">
              <h2 className="font-serif text-3xl mb-2">Completa tu reserva</h2>
              <p className="text-muted-foreground mb-8">Estás a un paso de confirmar tu cupo.</p>

              {error && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500 text-sm">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName">
                    Nombre completo <span className="text-accent">*</span>
                  </Label>
                  <Input
                    id="fullName"
                    type="text"
                    required
                    placeholder="Tu nombre completo"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="bg-background/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">
                    Correo electrónico <span className="text-accent">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    placeholder="tu@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-background/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="whatsapp">
                    WhatsApp <span className="text-accent">*</span>
                  </Label>
                  <Input
                    id="whatsapp"
                    type="tel"
                    required
                    placeholder="+506 8888 8888"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    className="bg-background/50"
                  />
                  <p className="text-xs text-muted-foreground">Te enviaremos los detalles finales por WhatsApp</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="document">Número de documento (opcional)</Label>
                  <Input
                    id="document"
                    type="text"
                    placeholder="Cédula"
                    value={formData.document}
                    onChange={(e) => setFormData({ ...formData, document: e.target.value })}
                    className="bg-background/50"
                  />
                </div>

                <div className="flex items-start gap-3 p-4 bg-muted/30 rounded-lg">
                  <Checkbox
                    id="terms"
                    checked={formData.acceptTerms}
                    onCheckedChange={(checked) => setFormData({ ...formData, acceptTerms: checked as boolean })}
                  />
                  <div className="space-y-1">
                    <label htmlFor="terms" className="text-sm font-medium leading-none cursor-pointer">
                      Acepto los términos y condiciones <span className="text-accent">*</span>
                    </label>
                    <p className="text-xs text-muted-foreground">
                      Al continuar aceptas nuestra{" "}
                      <Link href="/terminos" className="text-primary hover:underline" target="_blank">
                        política de términos
                      </Link>{" "}
                      y{" "}
                      <Link href="/privacidad" className="text-primary hover:underline" target="_blank">
                        privacidad
                      </Link>
                      .
                    </p>
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting || !formData.acceptTerms}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-lg"
                >
                  {isSubmitting ? "Procesando..." : "Confirmar reserva"}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Tu orden será guardada. Para completar el pago, el admin podrá marcarla como pagada desde el panel.
                </p>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
