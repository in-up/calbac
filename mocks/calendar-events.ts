import type { CalendarEvent, PasteHistoryItem } from "@/types/calendar"

export const mockCalendarEvents: CalendarEvent[] = [
  {
    id: "1",
    title: "팀 회의",
    startDate: "2025-09-23T14:00:00",
    endDate: "2025-09-23T15:00:00",
    location: "강남역",
    description: "팀 회의가 있고",
  },
  {
    id: "2",
    title: "프로젝트 미팅",
    startDate: "2025-09-23T19:00:00",
    endDate: "2025-09-23T20:00:00",
    location: null,
    description: "온라인으로 프로젝트 미팅이 있어.",
  },
  {
    id: "3",
    title: "의사 진료",
    startDate: "2025-09-24T10:30:00",
    endDate: "2025-09-24T11:30:00",
    location: "서울대병원",
    description: "정기 검진 예약",
  },
]

export const mockHistoryItems: PasteHistoryItem[] = [
  {
    id: "h1",
    createdAt: "2025-09-22T10:00:00Z",
    inputType: "text",
    inputPreview: "내일 오후 2시 강남역에서 팀 회의가 있고, 저녁 7시에는 온라인으로 프로젝트 미팅이 있어.",
    eventsCount: 2,
    events: mockCalendarEvents.slice(0, 2),
  },
  {
    id: "h2",
    createdAt: "2025-09-21T15:30:00Z",
    inputType: "image",
    inputPreview: "의사 진료 예약 안내 - 9월 24일 오전 10시 30분",
    eventsCount: 1,
    events: [mockCalendarEvents[2]],
  },
  {
    id: "h3",
    createdAt: "2025-09-20T09:15:00Z",
    inputType: "text",
    inputPreview: "다음 주 월요일 오전 9시 사무실에서 전체 회의",
    eventsCount: 1,
    events: [
      {
        id: "4",
        title: "전체 회의",
        startDate: "2025-09-29T09:00:00",
        endDate: "2025-09-29T10:00:00",
        location: "사무실",
        description: "다음 주 월요일 오전 9시 사무실에서 전체 회의",
      },
    ],
  },
]
