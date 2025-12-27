import type { Attendee } from "@/lib/types/admin"
import { StorageService, STORAGE_KEYS } from "./storage"

export class AttendeeService {
  static getAttendees(): Attendee[] {
    return StorageService.get<Attendee[]>(STORAGE_KEYS.ATTENDEES) || []
  }

  static getAttendeeById(id: string): Attendee | null {
    const attendees = this.getAttendees()
    return attendees.find((a) => a.id === id) || null
  }

  static getAttendeeByQR(qrCode: string): Attendee | null {
    const attendees = this.getAttendees()
    return attendees.find((a) => a.qrCode === qrCode) || null
  }

  static checkIn(id: string): Attendee {
    const attendees = this.getAttendees()
    const index = attendees.findIndex((a) => a.id === id)
    if (index === -1) throw new Error("Attendee not found")

    attendees[index] = {
      ...attendees[index],
      checkedIn: true,
      checkInTime: new Date().toISOString(),
    }

    StorageService.set(STORAGE_KEYS.ATTENDEES, attendees)
    return attendees[index]
  }

  static undoCheckIn(id: string): Attendee {
    const attendees = this.getAttendees()
    const index = attendees.findIndex((a) => a.id === id)
    if (index === -1) throw new Error("Attendee not found")

    attendees[index] = {
      ...attendees[index],
      checkedIn: false,
      checkInTime: undefined,
    }

    StorageService.set(STORAGE_KEYS.ATTENDEES, attendees)
    return attendees[index]
  }

  static getCheckInStats() {
    const attendees = this.getAttendees()
    return {
      total: attendees.length,
      checkedIn: attendees.filter((a) => a.checkedIn).length,
      pending: attendees.filter((a) => !a.checkedIn).length,
    }
  }
}
