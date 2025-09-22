"use client"

import { Card } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

export function LoadingSkeleton() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Loader2 className="h-6 w-6 animate-spin text-accent" />
        <p className="text-lg font-medium">AI가 일정을 분석하고 있습니다...</p>
      </div>

      <div className="flex gap-4 w-full">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="flex-1 p-6 animate-pulse">
            <div className="space-y-3">
              <div className="h-4 bg-muted rounded w-3/4"></div>
              <div className="h-3 bg-muted rounded w-1/2"></div>
              <div className="h-3 bg-muted rounded w-2/3"></div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
