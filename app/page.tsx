"use client"

import { useState, useEffect } from "react"
import { ChatInput } from "@/components/chat-input"
import { EventCardsList } from "@/components/event-cards-list"
import { LoadingSkeleton } from "@/components/loading-skeleton"
import { EventEditModal } from "@/components/event-edit-modal"
import type { CalendarEvent } from "@/types/calendar"
import { useAppStore } from "@/store/app-store"
import { useCalendarApi } from "@/hooks/use-calendar-api"
import { useICSDownload } from "@/hooks/use-ics-download"
import { AppHeader } from "@/components/app-header"
import { Button } from "@/components/ui/button"
import { HistoryModal } from "@/components/history-modal"
// import { mockHistoryItems } from "@/mocks/calendar-events" // Mock data is no longer needed

export default function HomePage() {
  const {
    currentEvents,
    isLoading,
    error,
    setCurrentEvents,
    clearCurrentEvents,
    toggleHistoryModal,
  } = useAppStore()

  const { generateCalendar } = useCalendarApi()
  const { downloadSingleEvent, downloadMultipleEvents } = useICSDownload()

  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)

  const handleSubmit = async (data: { type: "text" | "image"; content: string }) => {
    try {
      await generateCalendar(data)
    } catch (error) {
      console.error("Error processing input:", error)
    }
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
    <div className="flex flex-col h-screen bg-background">
      <AppHeader />

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-4xl flex-1 flex flex-col justify-center">
          {/* Error Display */}
          {error && (
            <div className="absolute top-20 left-1/2 -translate-x-1/2 w-full max-w-2xl p-4">
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                <p className="text-destructive text-sm">{error}</p>
              </div>
            </div>
          )}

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
            <div className="space-y-8 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                  붙여넣기 한 번으로, 일정 관리 시작.
                </h1>
                <p className="text-muted-foreground md:text-lg">
                  AI가 텍스트나 이미지에서 캘린더 이벤트를 자동으로 추출해 드립니다.
                </p>
              </div>
              <div className="w-full max-w-2xl mx-auto">
                <ChatInput onSubmit={handleSubmit} isLoading={isLoading} />
              </div>
            </div>
          )}
        </div>
        
        <footer className="py-4">
            <Button variant="link" className="text-muted-foreground" onClick={toggleHistoryModal}>기록 보기</Button>
        </footer>
      </main>

      <EventEditModal
        event={editingEvent}
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false)
          setEditingEvent(null)
        }}
        onSave={handleSaveEvent}
      />
      <HistoryModal />
    </div>
  )
}
