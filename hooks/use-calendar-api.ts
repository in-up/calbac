import { useAppStore, type Locale } from "@/store/app-store"
import type { CalendarEvent, PasteHistoryItem } from "@/types/calendar"
import Tesseract from "tesseract.js"

const tesseractLangMap: Record<Locale, string> = {
  ko: "kor+eng",
  en: "eng",
  ja: "jpn",
  "zh-CN": "chi_sim",
  "zh-TW": "chi_tra",
}

export function useCalendarApi() {
  const { 
    setCurrentEvents, 
    addToHistory, 
    setLoading, 
    setOcrLoading,
    setError, 
    language 
  } = useAppStore()

  const generateCalendar = async (data: { type: "text" | "image"; content: string | File }) => {
    // Reset states at the beginning
    setError(null)
    setLoading(false)
    setOcrLoading(false)

    let textContent = ""
    const inputType = data.type

    try {
      if (data.type === "image" && data.content instanceof File) {
        setOcrLoading(true)
        const tesseractLang = tesseractLangMap[language] || "kor+eng"
        const { data: { text } } = await Tesseract.recognize(data.content, tesseractLang, {
          logger: m => console.log("[DEBUG] Tesseract Progress:", m) 
        });
        textContent = text
        setOcrLoading(false)
      } else if (typeof data.content === 'string') {
        textContent = data.content
      }

      if (!textContent.trim()) {
        setCurrentEvents([])
        return
      }

      setLoading(true) // Start AI loading
      const response = await fetch("/api/generate-calendar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: textContent, type: inputType, language }),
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
          inputType: inputType,
          inputPreview: textContent.slice(0, 100),
          eventsCount: events.length,
          events,
        }
        addToHistory(historyItem)
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error occurred"
      console.error("Error in generateCalendar:", errorMessage)
      setError(errorMessage)
    } finally {
      setLoading(false)
      setOcrLoading(false)
    }
  }

  return {
    generateCalendar,
  }
}
