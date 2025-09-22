"use client"

import { useState } from "react"
import type { PasteHistoryItem } from "@/types/calendar"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface HistorySidebarProps {
  history: PasteHistoryItem[]
  onSelectHistory?: (item: PasteHistoryItem) => void
  onDeleteHistory?: (id: string) => void
  onNewChat?: () => void
  className?: string
}

export function HistorySidebar({
  history,
  onSelectHistory,
  onDeleteHistory,
  onNewChat,
  className,
}: HistorySidebarProps) {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  return (
    <div className={cn("w-64 bg-muted/30 border-r flex flex-col", className)}>
      <div className="p-4 border-b">
        <Button
          onClick={onNewChat}
          variant="ghost"
          className="w-full justify-start gap-2 text-lg font-semibold hover:bg-transparent"
        >
          Calbac
        </Button>
      </div>

      {/* History List */}
      <div className="flex-1 overflow-y-auto p-2">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-32 text-center px-4">
            <p className="text-sm text-muted-foreground">기록이 없습니다</p>
          </div>
        ) : (
          <div className="space-y-1">
            {history.map((item) => (
              <div
                key={item.id}
                className="relative group"
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <Button
                  variant="ghost"
                  className="w-full justify-start text-left h-auto p-3 pr-8"
                  onClick={() => onSelectHistory?.(item)}
                >
                  <div className="truncate text-sm">
                    {item.inputPreview.length > 35 ? `${item.inputPreview.slice(0, 35)}...` : item.inputPreview}
                  </div>
                </Button>

                {hoveredItem === item.id && (
                  <div className="absolute right-2 top-1/2 -translate-y-1/2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-muted">
                          <MoreHorizontal className="h-3 w-3" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => onDeleteHistory?.(item.id)}
                          className="text-destructive focus:text-destructive"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          삭제
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
