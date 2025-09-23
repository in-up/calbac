import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { format, parseISO } from "date-fns"
import type { CalendarEvent } from "@/types/calendar"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatForNotion(event: CalendarEvent): string {
  let result = event.title

  if (event.location) {
    result += ` (${event.location})`
  }

  if (!event.startDate) {
    return result
  }

  const startDate = parseISO(event.startDate)
  const endDate = parseISO(event.endDate)
  const isAllDay = event.startDate.endsWith("T00:00:00") && event.endDate.endsWith("T23:59:59")
  const isSameDay = format(startDate, "yyyy-MM-dd") === format(endDate, "yyyy-MM-dd")

  if (isSameDay) {
    result += ` on ${format(startDate, "MMM d, yyyy")}`
    if (isAllDay) {
      result += ` at 12:00 midnight - 11:59 PM`
    } else {
      result += ` at ${format(startDate, "h:mm a")} - ${format(endDate, "h:mm a")}`
    }
  } else {
    // Multi-day event
    result += ` on ${format(startDate, "MMM d, yyyy")}`
    if (isAllDay) {
      result += ` at 12:00 midnight - ${format(endDate, "MMM d, yyyy")} at 11:59 PM`
    } else {
      // Multi-day timed event (e.g., conference over several days)
      result += ` at ${format(startDate, "h:mm a")} - ${format(endDate, "MMM d, yyyy")} at ${format(endDate, "h:mm a")}`
    }
  }

  if (event.description) {
    result += `\n\n${event.description}`
  }

  return result
}
