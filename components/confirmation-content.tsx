"use client"

import { useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Download, Music, ImageIcon, Gift, Share2, Loader2, AlertCircle } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import type { Order, Attendee, TicketType } from "@/lib/types/database"

interface OrderData {
  order: Order
  attendee: Attendee
  ticket: TicketType
}

export function ConfirmationContent() {
  const searchParams = useSearchParams()
  const orderNumber = searchParams.get("order")

  const [orderData, setOrderData] = useState<OrderData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!orderNumber) {
      setError("No se proporcionó número de orden")
      setLoading(false)
      return
    }

    const fetchOrder = async () => {
      try {
        const response = await fetch(`/api/orders/${orderNumber}`)
        const data = await response.json()

        if (!response.ok || data.error) {
          throw new Error(data.error || "Error al cargar la orden")
        }

        setOrderData(data)
      } catch (err) {
        console.error("[v0] Error fetching order:", err)
        setError(err instanceof Error ? err.message : "Error al cargar la orden")
      } finally {
        setLoading(false)
      }
    }

    fetchOrder()
  }, [orderNumber])

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("es-CR", {
      style: "currency",
      currency: "CRC",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const welcomeGifts = [
    {
      icon: Music,
      title: "Playlist LATIDO",
      description: "Música curada para prepararte",
      action: "Escuchar ahora",
      link: "#",
    },
    {
      icon: Download,
      title: "Audio guiado 5 min",
      description: "Práctica de presencia para antes del evento",
      action: "Descargar",
      link: "/audio/latido-01.mp3",
    },
    {
      icon: ImageIcon,
      title: "Wallpaper LATIDO",
      description: "Fondo de pantalla exclusivo del evento",
      action: "Descargar",
      link: "/media/hero.jpg",
    },
    {
      icon: Share2,
      title: "Código de invitación",
      description: "Comparte LATIDO con alguien (válido 48h)",
      action: "Ver código",
      link: "#",
    },
  ]

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Cargando tu confirmación...</p>
        </div>
      </div>
    )
  }

  if (error || !orderData) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <Card className="glass p-8 max-w-md w-full text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="font-serif text-2xl mb-2">Error</h2>
          <p className="text-muted-foreground mb-6">{error || "No se pudo cargar la información de tu orden"}</p>
          <Button asChild>
            <Link href="/">Volver al inicio</Link>
          </Button>
        </Card>
      </div>
    )
  }

  const { order, attendee, ticket } = orderData
  const isPaid = order.status === "paid"

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-6"
          >
            <CheckCircle className="h-12 w-12 text-primary" />
          </motion.div>

          <h1 className="font-serif text-4xl md:text-5xl mb-4">
            {isPaid ? "¡Tu cupo está confirmado!" : "¡Reserva recibida!"}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            {isPaid
              ? `Gracias por confiar, ${order.buyer_name}. Te esperamos el 22 de febrero para vivir LATIDO juntos.`
              : `Gracias ${order.buyer_name}. Tu reserva está pendiente de pago. Te contactaremos pronto.`}
          </p>
        </motion.div>

        {/* Order Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="glass p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-serif text-2xl">Detalles de tu entrada</h2>
                <p className="text-sm text-muted-foreground">Orden: {order.order_number}</p>
              </div>
              <div className="text-right">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                    isPaid
                      ? "bg-green-500/20 text-green-500"
                      : order.status === "cancelled"
                        ? "bg-red-500/20 text-red-500"
                        : "bg-yellow-500/20 text-yellow-500"
                  }`}
                >
                  {isPaid ? "Pagado" : order.status === "cancelled" ? "Cancelado" : "Pendiente"}
                </span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Tipo de entrada</p>
                <p className="font-semibold">{ticket.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total</p>
                <p className="font-semibold text-primary text-xl">{formatPrice(order.total_amount)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Transporte</p>
                <p className="font-semibold">
                  {order.with_transport ? "Incluido desde San José" : "Por cuenta propia"}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Parqueadero</p>
                <p className="font-semibold">Incluido</p>
              </div>
            </div>

            {/* QR Code */}
            {isPaid && (
              <div className="border-t border-border pt-6">
                <div className="flex flex-col items-center justify-center py-8 bg-white rounded-lg">
                  <div className="w-48 h-48 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                    <span className="text-gray-600 text-xs text-center px-4">{attendee.qr_code}</span>
                  </div>
                  <p className="text-sm text-gray-600">Presenta este código el día del evento</p>
                </div>
              </div>
            )}

            {!isPaid && (
              <div className="border-t border-border pt-6">
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                  <p className="text-sm text-yellow-600">
                    Tu reserva está pendiente de pago. El equipo de LATIDO te contactará para finalizar el proceso.
                  </p>
                </div>
              </div>
            )}
          </Card>
        </motion.div>

        {/* Welcome Kit - Only show if paid */}
        {isPaid && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mb-12"
          >
            <div className="text-center mb-8">
              <Gift className="h-10 w-10 text-primary mx-auto mb-4" />
              <h2 className="font-serif text-3xl mb-2">Tu kit de bienvenida</h2>
              <p className="text-muted-foreground">Regalos inmediatos para que vayas entrando en Latido.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {welcomeGifts.map((gift, index) => (
                <motion.div
                  key={gift.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                >
                  <Card className="glass p-6 hover:border-primary/30 transition-all group cursor-pointer">
                    <gift.icon className="h-8 w-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
                    <h3 className="font-semibold mb-1">{gift.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{gift.description}</p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full group-hover:bg-primary/10 bg-transparent"
                      asChild={gift.link !== "#"}
                    >
                      {gift.link !== "#" ? <a href={gift.link}>{gift.action}</a> : <span>{gift.action}</span>}
                    </Button>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Important Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Card className="glass p-8 bg-primary/5 border-primary/20">
            <h3 className="font-semibold text-lg mb-4">Información importante</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Recibirás un correo con todos los detalles en los próximos minutos</li>
              {isPaid && <li>• El punto exacto del evento te llegará por WhatsApp 48h antes</li>}
              {order.with_transport && <li>• El punto de encuentro del transporte se confirmará 3 días antes</li>}
              <li>• Recuerda llevar ropa cómoda y calzado cerrado</li>
              <li>• Cualquier duda, escríbenos por WhatsApp</li>
            </ul>
          </Card>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-12"
        >
          <Button size="lg" variant="outline" asChild>
            <Link href="/">Volver al inicio</Link>
          </Button>
        </motion.div>
      </div>
    </div>
  )
}
