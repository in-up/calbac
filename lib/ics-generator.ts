import type { CalendarEvent } from "@/types/calendar"
import * as ics from "ics"

/**
 * Converts a date string to a valid ics DateArray.
 * Example: "2025-09-23T14:00:00" -> [2025, 9, 23, 14, 0]
 */
function toDateArray(dateString: string): ics.DateArray {
  const date = new Date(dateString)
  return [
    date.getFullYear(),
    date.getMonth() + 1,
    date.getDate(),
    date.getHours(),
    date.getMinutes(),
  ]
}

/**
 * Generates ICS file content from calendar events using the 'ics' library.
 */
function generateICS(events: CalendarEvent[]): string {
  const icsEvents: ics.EventAttributes[] = events.map((event) => ({
    uid: `${event.id}@calbac.app`,
    title: event.title,
    description: event.description,
    location: event.location || undefined,
    start: toDateArray(event.startDate),
    end: toDateArray(event.endDate),
    status: "CONFIRMED",
    calName: "Calbac Events",
    prodId: "-//Calbac//AI Calendar Generator//KO",
  }))

  const { error, value } = ics.createEvents(icsEvents)

  if (error) {
    console.error("Failed to create ICS data:", error)
    throw error
  }

  return value || ""
}

/**
 * Downloads ICS file to user's device.
 */
export function downloadICS(events: CalendarEvent[], filename?: string): void {
  const icsContent = generateICS(events)
  if (!icsContent) {
    console.error("ICS content is empty, aborting download.")
    return
  }

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" })

  const defaultFilename =
    events.length === 1
      ? `${events[0].title.replace(/[^a-zA-Z0-9가-힣]/g, "_")}.ics`
      : `calbac_events_${new Date().toISOString().split("T")[0]}.ics`

  const finalFilename = filename || defaultFilename

  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = finalFilename

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  URL.revokeObjectURL(url)
}
