import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { CalendarEvent, PasteHistoryItem, AppState } from "@/types/calendar"

interface AppStore extends AppState {
  // Actions
  setCurrentEvents: (events: CalendarEvent[]) => void
  addToHistory: (item: PasteHistoryItem) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  clearCurrentEvents: () => void
  removeFromHistory: (id: string) => void
  clearHistory: () => void
  toggleHistoryModal: () => void

  // Computed
  getHistoryById: (id: string) => PasteHistoryItem | undefined
}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Initial state
      currentEvents: [],
      history: [],
      isLoading: false,
      error: null,
      isHistoryModalOpen: false,

      // Actions
      setCurrentEvents: (events) => set({ currentEvents: events, error: null }),

      addToHistory: (item) =>
        set((state) => ({
          history: [item, ...state.history].slice(0, 50), // Keep only last 50 items
        })),

      setLoading: (loading) => set({ isLoading: loading }),

      setError: (error) => set({ error, isLoading: false }),

      clearCurrentEvents: () => set({ currentEvents: [] }),

      removeFromHistory: (id) =>
        set((state) => ({
          history: state.history.filter((item) => item.id !== id),
        })),

      clearHistory: () => set({ history: [] }),

      toggleHistoryModal: () => set((state) => ({ isHistoryModalOpen: !state.isHistoryModalOpen })),

      // Computed
      getHistoryById: (id) => get().history.find((item) => item.id === id),
    }),
    {
      name: "calbac-storage",
      partialize: (state) => ({
        history: state.history,
      }), // Only persist history, not current events or loading states
    },
  ),
)
