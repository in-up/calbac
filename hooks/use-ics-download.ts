"use client"

import type { CalendarEvent } from "@/types/calendar"
import { downloadICS } from "@/lib/ics-generator"
import { useToast } from "@/hooks/use-toast"

export function useICSDownload() {
  const { toast } = useToast()

  const downloadSingleEvent = (event: CalendarEvent) => {
    try {
      downloadICS([event])
      toast({
        title: "다운로드 완료",
        description: `"${event.title}" 일정이 다운로드되었습니다.`,
      })
    } catch (error) {
      console.error("Error downloading single event:", error)
      toast({
        title: "다운로드 실패",
        description: "파일 다운로드 중 오류가 발생했습니다.",
        variant: "destructive",
      })
    }
  }

  const downloadMultipleEvents = (events: CalendarEvent[]) => {
    try {
      downloadICS(events)
      toast({
        title: "다운로드 완료",
        description: `${events.length}개의 일정이 다운로드되었습니다.`,
      })
    } catch (error) {
      console.error("Error downloading multiple events:", error)
      toast({
        title: "다운로드 실패",
        description: "파일 다운로드 중 오류가 발생했습니다.",
        variant: "destructive",
      })
    }
  }

  return {
    downloadSingleEvent,
    downloadMultipleEvents,
  }
}
