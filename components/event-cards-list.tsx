"use client"

import type { CalendarEvent } from "@/types/calendar"
import { EventCard } from "./event-card"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

interface EventCardsListProps {
  events: CalendarEvent[]
  onEditEvent?: (event: CalendarEvent) => void
  onDownloadEvent?: (event: CalendarEvent) => void
  onDownloadAll?: (events: CalendarEvent[]) => void
}

export function EventCardsList({ events, onEditEvent, onDownloadEvent, onDownloadAll }: EventCardsListProps) {
  if (events.length === 0) {
    return null
  }

  return (
    <div className="flex flex-col items-center justify-center max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between w-full">
        <div className="text-center flex-1">
          <h2 className="text-xl font-semibold text-foreground">추출된 일정</h2>
          <p className="text-sm text-muted-foreground mt-1">{events.length}개의 일정이 발견되었습니다</p>
        </div>

        <Button
          onClick={() => onDownloadAll?.(events)}
          className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground"
          size="sm"
        >
          <Download className="h-4 w-4" />
          모두 저장
        </Button>
      </div>

      {/* Cards Container - Horizontal scroll centered */}
      <div className="w-full overflow-x-auto pb-4">
        <div className="flex gap-4 justify-start min-w-max px-4 md:px-0 md:justify-center">
          {events.map((event) => (
            <EventCard key={event.id} event={event} onEdit={onEditEvent} onDownload={onDownloadEvent} />
          ))}
        </div>
      </div>
    </div>
  )
}
