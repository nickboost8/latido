"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { AttendeeService } from "@/lib/services/attendee-service"
import { TicketService } from "@/lib/services/ticket-service"
import type { Attendee } from "@/lib/types/admin"
import { ScanLine, Search, CheckCircle2, AlertCircle, User, Ticket, Bus } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { motion, AnimatePresence } from "framer-motion"

export default function AdminCheckInPage() {
  const [qrCode, setQrCode] = useState("")
  const [result, setResult] = useState<{
    type: "success" | "error" | "already"
    attendee?: Attendee
    message: string
  } | null>(null)

  const handleCheckIn = (e: React.FormEvent) => {
    e.preventDefault()

    const attendee = AttendeeService.getAttendeeByQR(qrCode.trim())

    if (!attendee) {
      setResult({
        type: "error",
        message: "Código no encontrado",
      })
      return
    }

    if (attendee.checkedIn) {
      setResult({
        type: "already",
        attendee,
        message: "Este asistente ya hizo check-in",
      })
      return
    }

    AttendeeService.checkIn(attendee.id)
    setResult({
      type: "success",
      attendee,
      message: "Check-in exitoso",
    })

    // Clear form after 3 seconds
    setTimeout(() => {
      setQrCode("")
      setResult(null)
    }, 3000)
  }

  const ticket = result?.attendee ? TicketService.getTicketById(result.attendee.ticketTypeId) : null

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="inline-block mb-4"
        >
          <ScanLine className="h-16 w-16 text-primary" />
        </motion.div>
        <h2 className="font-serif text-3xl mb-2">Check-in Rápido</h2>
        <p className="text-muted-foreground">Escanea o ingresa el código de la orden</p>
      </div>

      <Card className="glass p-8">
        <form onSubmit={handleCheckIn} className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              value={qrCode}
              onChange={(e) => setQrCode(e.target.value)}
              placeholder="Ingresa el código (ej: LAT-12345678)"
              className="pl-10 text-lg h-14 bg-secondary/50"
              autoFocus
            />
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={!qrCode.trim()}>
            <ScanLine className="h-5 w-5 mr-2" />
            Realizar Check-in
          </Button>
        </form>
      </Card>

      {/* Result */}
      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card
              className={`glass p-6 ${
                result.type === "success"
                  ? "border-green-500/50 bg-green-500/10"
                  : result.type === "already"
                    ? "border-amber-500/50 bg-amber-500/10"
                    : "border-red-500/50 bg-red-500/10"
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  {result.type === "success" ? (
                    <CheckCircle2 className="h-12 w-12 text-green-500" />
                  ) : result.type === "already" ? (
                    <AlertCircle className="h-12 w-12 text-amber-500" />
                  ) : (
                    <AlertCircle className="h-12 w-12 text-red-500" />
                  )}
                </div>

                <div className="flex-1">
                  <h3
                    className={`font-semibold text-xl mb-2 ${
                      result.type === "success"
                        ? "text-green-500"
                        : result.type === "already"
                          ? "text-amber-500"
                          : "text-red-500"
                    }`}
                  >
                    {result.message}
                  </h3>

                  {result.attendee && (
                    <div className="space-y-3 mt-4">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{result.attendee.name}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Ticket className="h-4 w-4 text-muted-foreground" />
                        <Badge variant="outline">{ticket?.name}</Badge>
                        {result.attendee.withTransport && (
                          <Badge variant="outline" className="bg-primary/10">
                            <Bus className="h-3 w-3 mr-1" />
                            Transporte
                          </Badge>
                        )}
                      </div>

                      {result.attendee.checkedIn && result.attendee.checkInTime && (
                        <p className="text-sm text-muted-foreground">
                          Hora de check-in:{" "}
                          {new Date(result.attendee.checkInTime).toLocaleString("es-CO", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats */}
      <Card className="glass p-6">
        <h3 className="font-semibold mb-4">Estadísticas del Día</h3>
        <div className="grid grid-cols-3 gap-4">
          {(() => {
            const stats = AttendeeService.getCheckInStats()
            return (
              <>
                <div className="text-center">
                  <p className="text-2xl font-bold">{stats.total}</p>
                  <p className="text-sm text-muted-foreground">Total</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-500">{stats.checkedIn}</p>
                  <p className="text-sm text-muted-foreground">Check-in</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-amber-500">{stats.pending}</p>
                  <p className="text-sm text-muted-foreground">Pendientes</p>
                </div>
              </>
            )
          })()}
        </div>
      </Card>
    </div>
  )
}
