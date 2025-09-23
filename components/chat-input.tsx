import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ArrowUp, Loader2, UploadCloud } from "lucide-react"
import { useAppStore } from "@/store/app-store"

interface ChatInputProps {
  onSubmit: (data: { type: "text" | "image"; content: string | File }) => void
  isDragging: boolean
}

export function ChatInput({ onSubmit, isDragging }: ChatInputProps) {
  const [input, setInput] = useState("")
  const { isLoading, isOcrLoading } = useAppStore()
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
        onSubmit({ type: "image", content: file })
      }
      return
    }

    setTimeout(() => {
      const pastedText = textareaRef.current?.value
      if (pastedText && pastedText.trim()) {
        onSubmit({ type: "text", content: pastedText.trim() })
        setInput("")
      }
    }, 0)
  }

  const totalLoading = isLoading || isOcrLoading

  return (
    <div className="relative w-full">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleSubmit()
        }}
      >
        <div className="relative">
          <Textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            placeholder={totalLoading ? "분석 중..." : "여기에 텍스트나 이미지를 붙여넣으세요..."}
            className={`min-h-[80px] w-full resize-none rounded-xl border bg-background p-4 pr-16 text-base shadow-sm transition-all duration-200 ease-in-out focus-visible:ring-2 focus-visible:ring-ring ${isDragging ? 'border-2 border-blue-500 ring-4 ring-blue-500/20' : 'border-input'}`}
            disabled={totalLoading}
          />
          {isDragging && !totalLoading && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-blue-500/10">
                <UploadCloud className="h-8 w-8 text-blue-600" />
                <p className="mt-2 font-semibold text-blue-600">여기에 파일을 놓아주세요</p>
            </div>
          )}
        </div>
        <Button
          type="submit"
          disabled={!input.trim() || totalLoading}
          size="icon"
          className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg"
        >
          {totalLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <ArrowUp className="h-5 w-5" />}
          <span className="sr-only">전송</span>
        </Button>
      </form>
    </div>
  )
}
