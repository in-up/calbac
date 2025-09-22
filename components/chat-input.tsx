"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Send, Loader2 } from "lucide-react"
import Tesseract from "tesseract.js"

interface ChatInputProps {
  onSubmit: (data: { type: "text" | "image"; content: string }) => void
  isLoading: boolean
}

export function ChatInput({ onSubmit, isLoading }: ChatInputProps) {
  const [input, setInput] = useState("")
  const [isOcrLoading, setIsOcrLoading] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSubmit = () => {
    if (!input.trim() || isLoading || isOcrLoading) return
    onSubmit({ type: "text", content: input.trim() })
    setInput("")
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items
    if (!items) return

    const imageItem = Array.from(items).find((item) => item.type.startsWith("image/"))

    if (imageItem) {
      e.preventDefault()
      const file = imageItem.getAsFile()
      if (file) {
        setIsOcrLoading(true)
        Tesseract.recognize(file, "eng+kor", {
          logger: (m) => console.log(m), // Optional: log progress
        })
          .then(({ data: { text } }) => {
            onSubmit({ type: "image", content: text })
          })
          .catch((err) => {
            console.error("OCR Error:", err)
            // Optionally, inform the user about the error
          })
          .finally(() => {
            setIsOcrLoading(false)
          })
      }
      return
    }

    // Let the default paste action happen for text
    setTimeout(() => {
      const pastedText = textareaRef.current?.value
      if (pastedText && pastedText.trim()) {
        onSubmit({ type: "text", content: pastedText.trim() })
        setInput("") // Clear textarea after processing
      }
    }, 0)
  }

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current
    if (textarea) {
      textarea.style.height = "auto"
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`
    }
  }, [input])

  const totalLoading = isLoading || isOcrLoading

  return (
    <div className="relative w-full">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleSubmit()
        }}
      >
        <Textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          placeholder={isOcrLoading ? "이미지 분석 중..." : "여기에 텍스트나 이미지를 붙여넣으세요..."}
          className="min-h-[60px] w-full resize-none rounded-xl border border-input bg-background p-4 pr-16 text-base shadow-sm focus-visible:ring-1 focus-visible:ring-ring"
          disabled={totalLoading}
        />
        <Button
          type="submit"
          disabled={(!input.trim() && !isOcrLoading) || totalLoading}
          size="icon"
          className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg"
        >
          {totalLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
          <span className="sr-only">전송</span>
        </Button>
      </form>
    </div>
  )
}
