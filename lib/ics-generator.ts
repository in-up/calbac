import type { CalendarEvent } from "@/types/calendar"

/**
 * Generates ICS file content from calendar events
 */
export function generateICS(events: CalendarEvent[], filename?: string): string {
  const now = new Date()
  const timestamp = now.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"

  let icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Calbac//AI Calendar Generator//KO",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
  ]

  events.forEach((event, index) => {
    const startDate = new Date(event.startDate)
    const endDate = new Date(event.endDate)

    // Format dates for ICS (YYYYMMDDTHHMMSSZ)
    const formatICSDate = (date: Date): string => {
      return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"
    }

    // Check if it's an all-day event
    const isAllDay = event.startDate.includes("T00:00:00") && event.endDate.includes("T23:59:59")

    let dtStart: string
    let dtEnd: string

    if (isAllDay) {
      // All-day events use DATE format (YYYYMMDD)
      dtStart = `DTSTART;VALUE=DATE:${event.startDate.split("T")[0].replace(/-/g, "")}`
      dtEnd = `DTEND;VALUE=DATE:${event.endDate.split("T")[0].replace(/-/g, "")}`
    } else {
      // Regular events use DATETIME format
      dtStart = `DTSTART:${formatICSDate(startDate)}`
      dtEnd = `DTEND:${formatICSDate(endDate)}`
    }

    const eventLines = [
      "BEGIN:VEVENT",
      `UID:${event.id}@calbac.app`,
      `DTSTAMP:${timestamp}`,
      dtStart,
      dtEnd,
      `SUMMARY:${escapeICSText(event.title)}`,
      `DESCRIPTION:${escapeICSText(event.description)}`,
    ]

    if (event.location) {
      eventLines.push(`LOCATION:${escapeICSText(event.location)}`)
    }

    eventLines.push(
      `CREATED:${timestamp}`,
      `LAST-MODIFIED:${timestamp}`,
      "STATUS:CONFIRMED",
      "TRANSP:OPAQUE",
      "END:VEVENT",
    )

    icsContent = icsContent.concat(eventLines)
  })

  icsContent.push("END:VCALENDAR")

  return icsContent.join("\r\n")
}

/**
 * Escapes special characters in ICS text fields
 */
function escapeICSText(text: string): string {
  return text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n").replace(/\r/g, "")
}

/**
 * Downloads ICS file to user's device
 */
export function downloadICS(events: CalendarEvent[], filename?: string): void {
  const icsContent = generateICS(events, filename)
  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" })

  const defaultFilename =
    events.length === 1
      ? `${events[0].title.replace(/[^a-zA-Z0-9가-힣]/g, "_")}.ics`
      : `calbac_events_${new Date().toISOString().split("T")[0]}.ics`

  const finalFilename = filename || defaultFilename

  // Create download link
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = finalFilename

  // Trigger download
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  // Clean up
  URL.revokeObjectURL(url)
}

/**
 * Generates a preview of the ICS content for debugging
 */
export function previewICS(events: CalendarEvent[]): string {
  return generateICS(events)
}
