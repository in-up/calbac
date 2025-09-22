"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Loader2, Upload, FileText, ImageIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface PasteAreaProps {
  onPaste: (data: { type: "text" | "image"; content: string }) => void
  isLoading: boolean
}

export function PasteArea({ onPaste, isLoading }: PasteAreaProps) {
  const [isDragOver, setIsDragOver] = useState(false)
  const pasteAreaRef = useRef<HTMLDivElement>(null)

  const handlePaste = async (e: ClipboardEvent) => {
    e.preventDefault()

    const items = e.clipboardData?.items
    if (!items) return

    for (const item of Array.from(items)) {
      if (item.type.startsWith("image/")) {
        const file = item.getAsFile()
        if (file) {
          // TODO: Implement OCR with Tesseract.js
          onPaste({ type: "image", content: "OCR 결과 텍스트 (구현 예정)" })
        }
        return
      } else if (item.type === "text/plain") {
        const text = await new Promise<string>((resolve) => {
          item.getAsString(resolve)
        })
        onPaste({ type: "text", content: text })
        return
      }
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)

    const files = Array.from(e.dataTransfer.files)
    const textData = e.dataTransfer.getData("text/plain")

    if (textData) {
      onPaste({ type: "text", content: textData })
    } else if (files.length > 0 && files[0].type.startsWith("image/")) {
      // TODO: Implement OCR with Tesseract.js
      onPaste({ type: "image", content: "OCR 결과 텍스트 (구현 예정)" })
    }
  }

  // Add paste event listener
  useEffect(() => {
    const element = pasteAreaRef.current
    if (element) {
      element.addEventListener("paste", handlePaste as any)
      return () => element.removeEventListener("paste", handlePaste as any)
    }
  }, [])

  return (
    <Card
      ref={pasteAreaRef}
      className={cn(
        "relative flex flex-col items-center justify-center min-h-[300px] p-8 border-2 border-dashed transition-all duration-200 cursor-pointer",
        isDragOver ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50",
        isLoading && "pointer-events-none opacity-50",
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      tabIndex={0}
    >
      {isLoading ? (
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <div className="text-center">
            <p className="text-lg font-medium">AI가 일정을 분석하고 있습니다...</p>
            <p className="text-sm text-muted-foreground mt-1">잠시만 기다려주세요</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-full bg-primary/10">
              <FileText className="h-8 w-8 text-primary" />
            </div>
            <div className="text-muted-foreground">또는</div>
            <div className="p-3 rounded-full bg-secondary/10">
              <ImageIcon className="h-8 w-8 text-secondary" />
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-balance">텍스트나 이미지를 붙여넣으세요</h2>
            <p className="text-muted-foreground text-pretty max-w-md">
              Ctrl+V로 일정 정보가 포함된 텍스트나 이미지를 붙여넣으면, AI가 자동으로 캘린더 이벤트를 생성해드립니다.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Upload className="h-4 w-4" />
            <span>드래그 앤 드롭도 지원합니다</span>
          </div>
        </div>
      )}
    </Card>
  )
}
