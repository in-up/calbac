import type { PasteHistoryItem } from "@/types/calendar"
import { useAppStore } from "@/store/app-store"
import { mockCalendarEvents } from "@/mocks/calendar-events"

export function useMockApi() {
  const { setCurrentEvents, addToHistory, setLoading, setError } = useAppStore()

  const generateCalendar = async (data: { type: "text" | "image"; content: string }) => {
    setLoading(true)
    setError(null)

    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Use mock data
      const events = mockCalendarEvents

      // Update current events
      setCurrentEvents(events)

      // Add to history
      const historyItem: PasteHistoryItem = {
        id: `h${Date.now()}`,
        createdAt: new Date().toISOString(),
        inputType: data.type,
        inputPreview: data.content.slice(0, 100),
        eventsCount: events.length,
        events,
      }

      addToHistory(historyItem)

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
