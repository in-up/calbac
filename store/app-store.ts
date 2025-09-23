import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { CalendarEvent, PasteHistoryItem, AppState } from "@/types/calendar"

// Add Locale type for language state
export type Locale = "ko" | "en" | "zh-CN" | "zh-TW" | "ja"
export type ActiveView = "main" | "settings" | "usage"

interface AppStore extends AppState {
  language: Locale
  lastApiCallHadResults: boolean | null
  isOcrLoading: boolean
  activeView: ActiveView
  useLocalStorage: boolean

  // Actions
  setCurrentEvents: (events: CalendarEvent[]) => void
  addToHistory: (item: PasteHistoryItem) => void
  setLoading: (loading: boolean) => void
  setOcrLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  clearCurrentEvents: () => void
  removeFromHistory: (id: string) => void
  clearHistory: () => void
  toggleHistoryModal: () => void
  setLanguage: (language: Locale) => void
  updateEvent: (eventId: string, updatedFields: Partial<CalendarEvent>) => void
  setActiveView: (view: ActiveView) => void
  setUseLocalStorage: (useLocalStorage: boolean) => void
}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Initial state
      currentEvents: [],
      history: [],
      isLoading: false,
      isOcrLoading: false,
      error: null,
      isHistoryModalOpen: false,
      language: "ko", // Default language
      lastApiCallHadResults: null,
      activeView: "main",
      useLocalStorage: true,

      // Actions
      setUseLocalStorage: (useLocalStorage) => set({ useLocalStorage }),
      setActiveView: (view) => set({ activeView: view }),
      setCurrentEvents: (events) =>
        set({ currentEvents: events, error: null, lastApiCallHadResults: events.length > 0 }),

      addToHistory: (item) =>
        set((state) => ({
          history: [item, ...state.history].slice(0, 50), // Keep only last 50 items
        })),

      setLoading: (loading) => set({ isLoading: loading }),
      setOcrLoading: (loading) => set({ isOcrLoading: loading }),

      setError: (error) => set({ error, isLoading: false, isOcrLoading: false }),

      clearCurrentEvents: () => set({ currentEvents: [], lastApiCallHadResults: null }),

      removeFromHistory: (id) =>
        set((state) => ({
          history: state.history.filter((item) => item.id !== id),
        })),

      clearHistory: () => set({ history: [] }),

      toggleHistoryModal: () => set((state) => ({ isHistoryModalOpen: !state.isHistoryModalOpen })),

      setLanguage: (language) => set({ language }),
      
      updateEvent: (eventId, updatedFields) =>
        set((state) => ({
          currentEvents: state.currentEvents.map((event) =>
            event.id === eventId ? { ...event, ...updatedFields } : event
          ),
        })),

      // Computed
      getHistoryById: (id) => get().history.find((item) => item.id === id),
    }),
    {
      name: "calbac-storage",
      partialize: (state) => ({
        history: state.history,
        language: state.language, // Persist language setting
        useLocalStorage: state.useLocalStorage,
      }),
    },
  ),
)
