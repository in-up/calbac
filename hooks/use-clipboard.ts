'use client'

import { useState } from "react"
import { useToast } from "@/components/ui/use-toast"

export function useClipboard() {
  const { toast } = useToast()

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast({
        title: "복사 완료",
        description: "클립보드에 복사되었습니다.",
      })
    } catch (error) {
      console.error("Failed to copy:", error)
      toast({
        title: "복사 실패",
        description: "클립보드 복사 중 오류가 발생했습니다.",
        variant: "destructive",
      })
    }
  }

  return { copyToClipboard }
}
