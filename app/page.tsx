'use client'

import { useState } from "react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { History, Terminal } from "lucide-react"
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
import { SettingsView } from "@/components/settings-view"
import { UsageView } from "@/components/usage-view"

// Dictionaries
import ko from "@/dictionaries/ko.json"
import en from "@/dictionaries/en.json"
const dictionaries = { ko, en }

export default function HomePage() {
  const {
    currentEvents,
    isLoading,
    error,
    setCurrentEvents,
    toggleHistoryModal,
    language,
    lastApiCallHadResults,
    activeView,
  } = useAppStore()

  const t = dictionaries[language] || ko

  const { generateCalendar } = useCalendarApi()
  const { downloadSingleEvent, downloadMultipleEvents } = useICSDownload()

  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  const handleSubmit = async (data: { type: "text" | "image"; content: string | File }) => {
    try {
      await generateCalendar(data)
    } catch (error) {
      console.error("Error processing input:", error)
    }
  }

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true)
    }
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setTimeout(() => {
        setIsDragging(false)
    }, 50)
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    e.dataTransfer.dropEffect = 'copy' 
    setIsDragging(true) 
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0]
      if (file.type.startsWith("image/")) {
        handleSubmit({ type: "image", content: file })
      }
      e.dataTransfer.clearData()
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

  const renderMainContent = () => {
    if (isLoading) {
      return <LoadingSkeleton />
    }
    if (currentEvents.length > 0) {
      return (
        <EventCardsList
          events={currentEvents}
          onEditEvent={handleEditEvent}
          onDownloadEvent={handleDownloadEvent}
          onDownloadAll={handleDownloadAll}
        />
      )
    }
    if (lastApiCallHadResults === false) {
      return (
        <div className="space-y-8 text-center">
            <Alert className="max-w-2xl mx-auto">
                <Terminal className="h-4 w-4" />
                <AlertTitle>결과 없음</AlertTitle>
                <AlertDescription>
                    입력하신 내용에서 일정을 추출할 수 없습니다. 다른 내용으로 다시 시도해 주세요.
                </AlertDescription>
            </Alert>
            <div className="w-full max-w-2xl mx-auto">
                <ChatInput onSubmit={handleSubmit} isDragging={isDragging} />
            </div>
        </div>
      )
    }
    // Initial state
    return (
      <div className="space-y-8 text-center">
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl tracking-tight" style={{ fontFamily: 'Daisy, sans-serif' }}>{t["home.title"]}</h1>
          <p className="text-muted-foreground md:text-sm mb-16 mt-2">{t["home.subtitle"]}</p>
        </div>
        <div className="w-full max-w-2xl mx-auto">
          <ChatInput onSubmit={handleSubmit} isDragging={isDragging} />
        </div>
      </div>
    )
  }

  const renderContent = () => {
    switch (activeView) {
      case 'main':
        return renderMainContent()
      case 'settings':
        return <SettingsView />
      case 'usage':
        return <UsageView />
      default:
        return renderMainContent()
    }
  }

  return (
    <div
      className="flex flex-col h-screen bg-background relative"
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {/* Position the header to float on top */}
      <div className="fixed inset-x-0 top-0 z-50 p-4">
        <AppHeader />
      </div>

      {/* Main Content with padding-top to avoid overlap */}
      <main className="flex-1 flex flex-col items-center justify-start p-4 md:p-8 pt-24">
        <div className="w-full max-w-4xl flex-1 flex flex-col justify-center">
          {/* Error Display */}
          {error && (
            <div className="absolute top-28 left-1/2 -translate-x-1/2 w-full max-w-2xl p-4">
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                <p className="text-destructive text-sm">{error}</p>
              </div>
            </div>
          )}

          {renderContent()}
        </div>

        <footer className="py-4">
          <Button 
            variant="ghost" 
            className="text-muted-foreground hover:bg-muted/50 hover:no-underline"
            onClick={toggleHistoryModal}
          >
            <History className="h-4 w-4" />
            {t["footer.history_button"]}
          </Button>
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
