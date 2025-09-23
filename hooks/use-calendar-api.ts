import type { CalendarEvent } from "@/types/calendar"
import { useAppStore } from "@/store/app-store"

export function useCalendarApi() {
  const { setCurrentEvents, addToHistory, setLoading, setError, language } = useAppStore()

  const generateCalendar = async (data: { type: "text" | "image"; content: string }) => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/generate-calendar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: data.content, type: data.type, language }), // Send language to API
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to generate calendar events")
      }

      const result = await response.json()
      const events: CalendarEvent[] = (result.events || []).map((e: any) => ({ ...e, id: e.id || `evt-${Math.random()}` }))

      setCurrentEvents(events)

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
