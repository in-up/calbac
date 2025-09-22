"use client"

import { useAppStore } from "@/store/app-store"
import type { PasteHistoryItem } from "@/types/calendar"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Trash2, Calendar, FileText, Image as ImageIcon } from "lucide-react"
import { format } from "date-fns"
import { ko } from "date-fns/locale"

export function HistoryModal() {
  const {
    isHistoryModalOpen,
    history,
    toggleHistoryModal,
    setCurrentEvents,
    removeFromHistory,
    clearHistory,
  } = useAppStore()

  const handleSelectHistory = (item: PasteHistoryItem) => {
    setCurrentEvents(item.events)
    toggleHistoryModal() // Close modal after selection
  }

  return (
    <Dialog open={isHistoryModalOpen} onOpenChange={toggleHistoryModal}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>생성 기록</DialogTitle>
        </DialogHeader>
        <div className="py-4">
          {history.length > 0 ? (
            <ScrollArea className="h-[60vh]">
              <div className="space-y-2 pr-6">
                {history.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-muted cursor-pointer"
                    onClick={() => handleSelectHistory(item)}
                  >
                    <div className="flex items-center gap-4 truncate">
                      {item.inputType === "image" ? (
                        <ImageIcon className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <FileText className="h-5 w-5 text-muted-foreground" />
                      )}
                      <div className="truncate">
                        <p className="truncate font-medium">
                          {item.eventsCount > 0 ? `${item.events[0].title}` : "일정 없음"}
                          {item.eventsCount > 1 && ` 외 ${item.eventsCount - 1}개`}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {format(new Date(item.createdAt), "yyyy년 M월 d일 HH:mm", { locale: ko })}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 flex-shrink-0"
                      onClick={(e) => {
                        e.stopPropagation() // Prevent row click
                        removeFromHistory(item.id)
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                      <span className="sr-only">삭제</span>
                    </Button>
                  </div>
                ))}
              </div>
            </ScrollArea>
          ) : (
            <div className="h-[60vh] flex flex-col items-center justify-center text-center">
                <Calendar className="h-12 w-12 text-muted-foreground/50"/>
                <h3 className="mt-4 text-lg font-semibold">기록이 없습니다</h3>
                <p className="mt-1 text-sm text-muted-foreground">일정을 생성하면 여기에 기록이 표시됩니다.</p>
            </div>
          )}
        </div>
        {history.length > 0 && (
          <DialogFooter>
            <Button variant="outline" onClick={clearHistory}>
              모든 기록 삭제
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  )
}
