import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ArrowUp, Loader2, Paperclip, ClipboardPaste, UploadCloud } from "lucide-react"
import { useAppStore } from "@/store/app-store"
import ko from "@/dictionaries/ko.json"
import en from "@/dictionaries/en.json"

const dictionaries = { ko, en }

interface ChatInputProps {
  onSubmit: (data: { type: "text" | "image"; content: string | File }) => void
  isDragging: boolean
}

export function ChatInput({ onSubmit, isDragging }: ChatInputProps) {
  const [input, setInput] = useState("")
  const { isLoading, isOcrLoading, language } = useAppStore()
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [tooltip, setTooltip] = useState<{ text: string; target: EventTarget & HTMLElement } | null>(null)

  const t = dictionaries[language] || ko

  // Auto-resize textarea height
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`
    }
  }, [input])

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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onSubmit({ type: "image", content: file })
    }
  }

  const handleClipboardPaste = async () => {
    try {
      const text = await navigator.clipboard.readText()
      if (text) {
        setInput((prev) => prev + text)
      }
    } catch (err) {
      console.error('Failed to read clipboard contents: ', err)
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
    // Allow default paste for text
  }

  const showTooltip = (e: React.MouseEvent<HTMLButtonElement>, text: string) => {
    setTooltip({ text, target: e.currentTarget })
  }

  const hideTooltip = () => {
    setTooltip(null)
  }

  const totalLoading = isLoading || isOcrLoading

  return (
      <div
        className={`relative w-full transition-all duration-200 ease-in-out ${
          isDragging ? "scale-105" : ""
        }`}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSubmit()
          }}
          className={`relative flex w-full flex-col rounded-3xl border bg-background dark:bg-input p-3 transition-all duration-200 ease-in-out shadow-md/3 ${isDragging ? 'border-blue-500 ring-2 ring-blue-500/30' : 'border-border'}`}>
          
          <Textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            placeholder={totalLoading ? "분석 중..." : t["chat.placeholder"]}
            className="mb-1 max-h-48 w-full flex-1 resize-none self-center overflow-y-auto border-none bg-transparent dark:bg-transparent text-base focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
            disabled={totalLoading}
            rows={1}
          />

          <div className="relative flex w-full items-center">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="flex-shrink-0 rounded-full"
                onClick={() => fileInputRef.current?.click()}
                onMouseEnter={(e) => showTooltip(e, t["chat.tooltip_upload"])}
                onMouseLeave={hideTooltip}
                disabled={totalLoading}
              >
                <Paperclip className="h-5 w-3" />
                <span className="sr-only">Upload image</span>
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="flex-shrink-0 rounded-full"
                onClick={handleClipboardPaste}
                onMouseEnter={(e) => showTooltip(e, t["chat.tooltip_paste"])}
                onMouseLeave={hideTooltip}
                disabled={totalLoading}
              >
                <ClipboardPaste className="h-5 w-5" />
                <span className="sr-only">Paste from clipboard</span>
              </Button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/*"
            />

            <div className="flex-grow" />

            <Button
              type="submit"
              disabled={!input.trim() || totalLoading}
              size="icon"
              className="flex-shrink-0 rounded-full bg-primary text-primary-foreground enabled:hover:bg-primary/90"
            >
              {totalLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <ArrowUp className="h-5 w-5" />
              )}
              <span className="sr-only">전송</span>
            </Button>
            {tooltip && (
              <div className="absolute bottom-full mb-0 rounded-sm bg-foreground px-3 py-2 text-xs text-background z-50 whitespace-nowrap"
                   style={{
                     left: tooltip.target.offsetLeft + tooltip.target.offsetWidth / 2,
                     transform: 'translateX(-50%)',
                   }}>
                {tooltip.text}
              </div>
            )}
          </div>
        </form>
        {isDragging && !totalLoading && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-blue-500/10">
            <UploadCloud className="h-8 w-8 text-blue-600" />
            <p className="mt-2 font-semibold text-blue-600">이미지를 놓아 업로드하세요</p>
          </div>
        )}
      </div>
  )
}