'use client'

import type { CalendarEvent } from "@/types/calendar"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin, Copy, Download } from "lucide-react"
import { format, parseISO } from "date-fns"
import { ko } from "date-fns/locale"
import { useClipboard } from "@/hooks/use-clipboard"
import { formatForNotion } from "@/lib/utils"
import { useAppStore } from "@/store/app-store"
import { EditableField } from "./editable-field"

interface EventCardProps {
  event: CalendarEvent
  onDownload?: (event: CalendarEvent) => void
}

export function EventCard({ event, onDownload }: EventCardProps) {
  const { copyToClipboard } = useClipboard()
  const { updateEvent } = useAppStore()
  const startDate = parseISO(event.startDate)
  const endDate = parseISO(event.endDate)

  const formatDate = (date: Date) => format(date, "M월 d일 (E)", { locale: ko })
  const formatTime = (date: Date) => format(date, "HH:mm")

  const isAllDay = event.startDate.includes("T00:00:00") && event.endDate.includes("T23:59:59")
  const isSameDay = format(startDate, "yyyy-MM-dd") === format(endDate, "yyyy-MM-dd")

  const handleCopy = () => {
    const notionText = formatForNotion(event)
    copyToClipboard(notionText)
  }

  const handleUpdate = (field: keyof CalendarEvent, value: string) => {
    updateEvent(event.id, { [field]: value })
  }

  return (
    <Card className="w-[300px] flex-shrink-0 hover:shadow-lg transition-all duration-200 border-border/50 group">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-3">
          <EditableField
            initialValue={event.title}
            onSave={(value) => handleUpdate("title", value)}
            className="font-semibold text-base leading-tight text-balance text-card-foreground"
          />
          <div className="flex gap-1 flex-shrink-0">
            <Button variant="ghost" size="sm" className="h-7 w-7 p-0 hover:bg-muted" onClick={handleCopy}>
              <Copy className="h-3.5 w-3.5" />
              <span className="sr-only">Notion 형식으로 복사</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-7 w-7 p-0 hover:bg-muted"
              onClick={() => onDownload?.(event)}
            >
              <Download className="h-3.5 w-3.5" />
              <span className="sr-only">ICS 파일 다운로드</span>
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 pt-0">
        {/* Date and Time */}
        <div className="flex items-start gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
          <div className="text-sm">
            <div className="font-medium text-foreground">{formatDate(startDate)}</div>
            {!isAllDay && (
              <div className="text-muted-foreground flex items-center gap-1 mt-1">
                <Clock className="h-3 w-3" />
                {isSameDay ? (
                  <span>
                    {formatTime(startDate)} - {formatTime(endDate)}
                  </span>
                ) : (
                  <span>
                    {formatTime(startDate)} ~ {formatDate(endDate)} {formatTime(endDate)}
                  </span>
                )}
              </div>
            )}
            {isAllDay && (
              <Badge variant="secondary" className="text-xs mt-1 bg-muted text-muted-foreground">
                종일
              </Badge>
            )}
          </div>
        </div>

        {/* Location */}
        <div className="flex items-start gap-2">
          <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
          <EditableField
            initialValue={event.location || ""}
            onSave={(value) => handleUpdate("location", value)}
            className="text-sm text-muted-foreground"
          />
        </div>

        {/* Description */}
        {event.description && (
          <div className="text-sm text-muted-foreground bg-muted/30 p-3 rounded-lg">
            <EditableField
              initialValue={event.description}
              onSave={(value) => handleUpdate("description", value)}
              className="text-pretty leading-relaxed w-full"
              as="textarea"
            />
          </div>
        )}
      </CardContent>
    </Card>
  )
}