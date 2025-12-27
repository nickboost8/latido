"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { AttendeeService } from "@/lib/services/attendee-service"
import { TicketService } from "@/lib/services/ticket-service"
import type { Attendee, TicketType } from "@/lib/types/admin"
import { Search, CheckCircle2, Circle, Mail, Phone, TicketIcon, Bus, QrCode } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"

export default function AdminAsistentesPage() {
  const [attendees, setAttendees] = useState<Attendee[]>([])
  const [tickets, setTickets] = useState<TicketType[]>([])
  const [filteredAttendees, setFilteredAttendees] = useState<Attendee[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedAttendee, setSelectedAttendee] = useState<Attendee | null>(null)

  useEffect(() => {
    loadData()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [attendees, searchTerm])

  const loadData = () => {
    const attendeesData = AttendeeService.getAttendees()
    const ticketsData = TicketService.getTickets()
    setAttendees(attendeesData)
    setTickets(ticketsData)
  }

  const applyFilters = () => {
    let filtered = [...attendees]

    if (searchTerm) {
      filtered = filtered.filter(
        (attendee) =>
          attendee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          attendee.phone.includes(searchTerm) ||
          attendee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          attendee.qrCode.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    setFilteredAttendees(filtered)
  }

  const handleToggleCheckIn = (attendee: Attendee) => {
    if (attendee.checkedIn) {
      AttendeeService.undoCheckIn(attendee.id)
    } else {
      AttendeeService.checkIn(attendee.id)
    }
    loadData()
  }

  const stats = AttendeeService.getCheckInStats()

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl mb-1">Asistentes Registrados</h2>
        <p className="text-muted-foreground">Gestiona y revisa el check-in de los asistentes</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="glass p-4">
          <p className="text-sm text-muted-foreground mb-1">Total Asistentes</p>
          <p className="text-3xl font-bold">{stats.total}</p>
        </Card>
        <Card className="glass p-4">
          <p className="text-sm text-muted-foreground mb-1">Check-in Completado</p>
          <p className="text-3xl font-bold text-green-500">{stats.checkedIn}</p>
        </Card>
        <Card className="glass p-4">
          <p className="text-sm text-muted-foreground mb-1">Pendientes</p>
          <p className="text-3xl font-bold text-amber-500">{stats.pending}</p>
        </Card>
      </div>

      {/* Search */}
      <Card className="glass p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por nombre, teléfono, email o código..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 bg-secondary/50"
          />
        </div>
      </Card>

      {/* Results */}
      {filteredAttendees.length === 0 ? (
        <Card className="glass p-12 text-center">
          <p className="text-muted-foreground">
            {attendees.length === 0 ? "No hay asistentes registrados aún" : "No se encontraron resultados"}
          </p>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filteredAttendees.map((attendee, index) => {
            const ticket = tickets.find((t) => t.id === attendee.ticketTypeId)
            return (
              <motion.div
                key={attendee.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card
                  className={`glass p-6 cursor-pointer transition-all hover:border-primary/50 ${
                    attendee.checkedIn ? "border-green-500/30 bg-green-500/5" : ""
                  }`}
                  onClick={() => setSelectedAttendee(attendee)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-lg">{attendee.name}</h3>
                        {attendee.checkedIn ? (
                          <CheckCircle2 className="h-5 w-5 text-green-500" />
                        ) : (
                          <Circle className="h-5 w-5 text-muted-foreground" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <QrCode className="h-3 w-3" />
                        {attendee.qrCode}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <p className="text-sm flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      {attendee.phone}
                    </p>
                    <p className="text-sm flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      {attendee.email}
                    </p>
                    <div className="flex items-center gap-2">
                      <TicketIcon className="h-4 w-4 text-muted-foreground" />
                      <Badge variant="outline">{ticket?.name}</Badge>
                      {attendee.withTransport && (
                        <Badge variant="outline" className="bg-primary/10">
                          <Bus className="h-3 w-3 mr-1" />
                          Transporte
                        </Badge>
                      )}
                    </div>
                  </div>

                  {attendee.checkedIn && attendee.checkInTime && (
                    <p className="text-xs text-muted-foreground mb-3">
                      Check-in:{" "}
                      {new Date(attendee.checkInTime).toLocaleString("es-CO", {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  )}

                  <Button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleToggleCheckIn(attendee)
                    }}
                    size="sm"
                    className="w-full"
                    variant={attendee.checkedIn ? "outline" : "default"}
                  >
                    {attendee.checkedIn ? "Deshacer Check-in" : "Marcar Check-in"}
                  </Button>
                </Card>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}
