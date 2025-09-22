"use client"

import { useState, useEffect } from "react"
import { ChatInput } from "@/components/chat-input"
import { EventCardsList } from "@/components/event-cards-list"
import { HistorySidebar } from "@/components/history-sidebar"
import { LoadingSkeleton } from "@/components/loading-skeleton"
import { EventEditModal } from "@/components/event-edit-modal"
import type { CalendarEvent, PasteHistoryItem } from "@/types/calendar"
import { useAppStore } from "@/store/app-store"
import { useMockApi } from "@/hooks/use-mock-api"
import { useICSDownload } from "@/hooks/use-ics-download"
import { mockHistoryItems } from "@/mocks/calendar-events"

export default function HomePage() {
  const {
    currentEvents,
    history,
    isLoading,
    error,
    setCurrentEvents,
    addToHistory,
    removeFromHistory,
    clearCurrentEvents,
  } = useAppStore()

  const { generateCalendar } = useMockApi()
  const { downloadSingleEvent, downloadMultipleEvents } = useICSDownload()

  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)

  // Initialize with mock history on first load
  useEffect(() => {
    if (history.length === 0) {
      mockHistoryItems.forEach((item) => addToHistory(item))
    }
  }, [history.length, addToHistory])

  const handleSubmit = async (data: { type: "text" | "image"; content: string }) => {
    try {
      await generateCalendar(data)
    } catch (error) {
      console.error("Error processing input:", error)
    }
  }

  const handleSelectHistory = (item: PasteHistoryItem) => {
    setCurrentEvents(item.events)
  }

  const handleDeleteHistory = (id: string) => {
    removeFromHistory(id)
  }

  const handleNewChat = () => {
    clearCurrentEvents()
  }

  const handleEditEvent = (event: CalendarEvent) => {
    setEditingEvent(event)
    setIsEditModalOpen(true)
  }

  const handleSaveEvent = (updatedEvent: CalendarEvent) => {
    const updatedEvents = currentEvents.map((event) => (event.id === updatedEvent.id ? updatedEvent : event))
    setCurrentEvents(updatedEvents)
  }

  const handleDownloadEvent = (event: CalendarEvent) => {
    downloadSingleEvent(event)
  }

  const handleDownloadAll = (events: CalendarEvent[]) => {
    downloadMultipleEvents(events)
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <HistorySidebar
        history={history}
        onSelectHistory={handleSelectHistory}
        onDeleteHistory={handleDeleteHistory}
        onNewChat={handleNewChat}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Error Display */}
        {error && (
          <div className="p-4">
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 max-w-2xl mx-auto">
              <p className="text-destructive text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-4xl">
            {isLoading ? (
              <LoadingSkeleton />
            ) : currentEvents.length > 0 ? (
              <EventCardsList
                events={currentEvents}
                onEditEvent={handleEditEvent}
                onDownloadEvent={handleDownloadEvent}
                onDownloadAll={handleDownloadAll}
              />
            ) : (
              <div className="space-y-8">
                <div className="text-center space-y-4">
                  <h1 className="text-2xl font-semibold">텍스트나 이미지를 붙여넣어 일정을 생성하세요</h1>
                  <p className="text-muted-foreground">AI가 자동으로 캘린더 이벤트를 추출해드립니다</p>
                </div>
                <ChatInput onSubmit={handleSubmit} isLoading={isLoading} />
              </div>
            )}
          </div>
        </div>
      </div>

      <EventEditModal
        event={editingEvent}
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false)
          setEditingEvent(null)
        }}
        onSave={handleSaveEvent}
      />
    </div>
  )
}
