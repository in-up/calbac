import type { CalendarEvent } from "@/types/calendar"
import { useAppStore } from "@/store/app-store"

export function useCalendarApi() {
  const { setCurrentEvents, addToHistory, setLoading, setError } = useAppStore()

  const generateCalendar = async (data: { type: "text" | "image"; content: string }) => {
    setLoading(true)
    setError(null)

    try {
      // TODO: Replace with actual API call
      const response = await fetch("/api/generate-calendar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: data.content }),
      })

      if (!response.ok) {
        throw new Error("Failed to generate calendar events")
      }

      const result = await response.json()
      // The backend now returns a root `events` property
      const events: CalendarEvent[] = (result.events || []).map((e: any) => ({ ...e, id: e.id || `evt-${Math.random()}` }))

      // Update current events
      setCurrentEvents(events)

      // Add to history if there are events
      if (events.length > 0) {
        const historyItem: PasteHistoryItem = {
          id: `h${Date.now()}`,
          createdAt: new Date().toISOString(),
          inputType: data.type,
          inputPreview: data.content.slice(0, 100),
          eventsCount: events.length,
          events,
        }
        addToHistory(historyItem)
      }

      return events
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error occurred"
      setError(errorMessage)
      throw error
    } finally {
      setLoading(false)
    }
  }

  return {
    generateCalendar,
  }
}
