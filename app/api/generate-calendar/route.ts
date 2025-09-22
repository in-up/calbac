import { type NextRequest, NextResponse } from "next/server"
import type { CalendarEvent } from "@/types/calendar"

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json()

    if (!text || typeof text !== "string") {
      return NextResponse.json({ error: "텍스트 데이터가 필요합니다." }, { status: 400 })
    }

    // TODO: Implement actual AI integration with GPT-5 nano
    // For now, return mock data
    const mockEvents: CalendarEvent[] = [
      {
        id: `event_${Date.now()}_1`,
        title: "추출된 일정 1",
        startDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        endDate: new Date(Date.now() + 24 * 60 * 60 * 1000 + 60 * 60 * 1000).toISOString(),
        location: "추출된 장소",
        description: `원본 텍스트: ${text.slice(0, 100)}...`,
      },
    ]

    // TODO: Log to Vercel KV for analytics
    console.log("Input:", text)
    console.log("Output:", mockEvents)

    return NextResponse.json({ events: mockEvents })
  } catch (error) {
    console.error("Error in generate-calendar API:", error)
    return NextResponse.json({ error: "서버 오류가 발생했습니다." }, { status: 500 })
  }
}
