import { useAppStore, type Locale } from "@/store/app-store"
import type { CalendarEvent, PasteHistoryItem } from "@/types/calendar"
import Tesseract from "tesseract.js"

const tesseractLangMap = {
  ko: "kor",
  en: "eng",
  ja: "jpn",
  "zh-CN": "chi_sim",
  "zh-TW": "chi_tra",
}

export function useCalendarApi() {
  const { setCurrentEvents, addToHistory, setLoading, setError, language } = useAppStore()

  const generateCalendar = async (data: { type: "text" | "image"; content: string | File }) => {
    setLoading(true)
    setError(null)

    let textContent = ""
    const inputType = data.type

    try {
      if (data.type === "image" && data.content instanceof File) {
        console.log("[DEBUG] Hook received a file, starting OCR...");
        let tesseractLang = tesseractLangMap[language];
        if (language === 'ko') {
          tesseractLang = 'kor+eng';
        }
        const { data: { text } } = await Tesseract.recognize(data.content, tesseractLang, {
          logger: m => console.log("[DEBUG] Tesseract Progress:", m) 
        });
        textContent = text
        console.log("[DEBUG] Hook finished OCR, extracted text:", textContent);
      } else if (typeof data.content === 'string') {
        textContent = data.content
      }

      if (!textContent.trim()) {
        console.log("[DEBUG] No text content to process, aborting API call.");
        setCurrentEvents([]) // Clear previous results
        return
      }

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

      return events
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error occurred"
      console.error("Error in generateCalendar:", errorMessage)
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
