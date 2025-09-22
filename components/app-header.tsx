"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Settings } from "lucide-react"

export function AppHeader() {
  return (
    <header className="flex items-center justify-between p-4 border-b">
      {/* Left: Logo */}
      <div className="flex items-center gap-2">
        <Image src="/placeholder-logo.svg" alt="Calbac Logo" width={24} height={24} />
        <span className="font-semibold text-lg">Calbac</span>
      </div>

      {/* Center: Menu */}
      <div className="hidden md:flex items-center gap-2">
        <Button variant="ghost" size="sm">캘린더 추출</Button>
        <Button variant="ghost" size="sm">사용 방법</Button>
      </div>

      {/* Right: Settings */}
      <div>
        <Button variant="ghost" size="icon">
          <Settings className="h-5 w-5" />
          <span className="sr-only">Settings</span>
        </Button>
      </div>
    </header>
  )
}
