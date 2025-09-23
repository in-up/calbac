"use client"

import { EventCardSkeleton } from "./event-card-skeleton"

export function LoadingSkeleton() {
  return (
    <div className="flex flex-col items-center justify-center max-w-6xl mx-auto space-y-6 animate-pulse">
      <div className="flex items-center justify-between w-full">
        <div className="text-center flex-1">
          <h2 className="text-xl font-semibold text-foreground">AI 분석 중...</h2>
          <p className="text-sm text-muted-foreground mt-1">잠시만 기다려주세요, 일정을 추출하고 있습니다.</p>
        </div>
      </div>
      <div className="w-full overflow-hidden">
        <div className="flex gap-4 justify-center min-w-max px-4 md:px-0">
          <EventCardSkeleton />
          <EventCardSkeleton />
          <EventCardSkeleton />
        </div>
      </div>
    </div>
  )
}
