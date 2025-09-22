export interface CalendarEvent {
  id: string
  title: string
  startDate: string // ISO 8601 Format
  endDate: string // ISO 8601 Format
  location: string | null
  description: string
}

export interface PasteHistoryItem {
  id: string
  createdAt: string
  inputType: "text" | "image"
  inputPreview: string // First 100 chars of input
  eventsCount: number
  events: CalendarEvent[]
}

export interface AppState {
  currentEvents: CalendarEvent[]
  history: PasteHistoryItem[]
  isLoading: boolean
  error: string | null
}
