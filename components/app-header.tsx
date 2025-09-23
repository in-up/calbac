'use client'

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Settings } from "lucide-react"
import { useAppStore } from "@/store/app-store"

// A simple dictionary for the header, will be expanded
const dictionaries = {
  ko: {
    extract: "캘린더 추출",
    usage: "사용 방법",
    settings: "설정"
  },
  en: {
    extract: "Extract Calendar",
    usage: "How to Use",
    settings: "Settings"
  },
  // Add other languages as needed
  "zh-CN": { extract: "日历提取", usage: "使用方法", settings: "设置" },
  "zh-TW": { extract: "行事曆擷取", usage: "使用方法", settings: "設定" },
  ja: { extract: "カレンダー抽出", usage: "使い方", settings: "設定" }
}

export function AppHeader() {
  const { language, clearCurrentEvents } = useAppStore()
  const t = dictionaries[language] || dictionaries.ko

  return (
    <header className="flex items-center justify-between p-4 border-b">
      {/* Left: Logo */}
      <Link
        href="/"
        className="flex items-center gap-2"
        onClick={(e) => {
          // Prevent full page reload, just reset state
          e.preventDefault()
          clearCurrentEvents()
        }}
      >
        <Image src="/placeholder-logo.svg" alt="Calbac Logo" width={24} height={24} />
        <span className="font-semibold text-lg">Calbac</span>
      </Link>

      {/* Center: Menu */}
      <div className="hidden md:flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={(e) => {
            e.preventDefault()
            clearCurrentEvents()
          }}
          asChild
        >
          <Link href="/">{t.extract}</Link>
        </Button>
        <Button variant="ghost" size="sm">
          {t.usage}
        </Button>
      </div>

      {/* Right: Settings */}
      <div>
        <Button variant="ghost" size="icon" asChild>
          <Link href="/settings">
            <Settings className="h-5 w-5" />
            <span className="sr-only">{t.settings}</span>
          </Link>
        </Button>
      </div>
    </header>
  )
}
