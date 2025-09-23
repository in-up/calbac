'use client'

import Image from "next/image"
import { useAppStore } from "@/store/app-store"

// Dictionaries for multilingual support
const dictionaries = {
  ko: {
    title: "어떻게 사용하나요?",
    step1: {
      title: "1. 내용 붙여넣기",
      description: "캘린더에 추가하고 싶은 일정 정보를 텍스트로 붙여넣거나, 일정 정보가 담긴 이미지를 첨부하세요.",
    },
    step2: {
      title: "2. 일정 확인하기",
      description: "AI가 자동으로 날짜, 시간, 내용을 분석하여 캘린더 형식으로 보여줍니다. 잘못된 정보는 수정할 수 있습니다.",
    },
    step3: {
      title: "3. 캘린더에 추가",
      description: "'캘린더에 추가' 버튼을 눌러 .ics 파일을 다운로드하고, 사용하시는 캘린더 앱에서 열면 일정이 추가됩니다.",
    },
  },
  en: {
    title: "How to Use",
    step1: {
      title: "1. Paste Content",
      description: "Paste the event information you want to add to your calendar as text, or attach an image containing the event details.",
    },
    step2: {
      title: "2. Review Events",
      description: "The AI will automatically analyze the date, time, and content and display it in a calendar format. You can edit any incorrect information.",
    },
    step3: {
      title: "3. Add to Calendar",
      description: "Click the 'Add to Calendar' button to download the .ics file, and open it in your calendar app to add the event.",
    },
  },
}

export function UsageView() {
  const { language } = useAppStore()
  const t = dictionaries[language] || dictionaries.ko

  const steps = [
    { ...t.step1, image: "/placeholder.svg" },
    { ...t.step2, image: "/placeholder.svg" },
    { ...t.step3, image: "/placeholder.svg" },
  ]

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center">
      <h2 className="text-2xl font-bold mb-8">{t.title}</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center space-y-4">
            <div className="w-full h-40 bg-muted rounded-lg flex items-center justify-center">
              <Image src={step.image} alt={step.title} width={80} height={80} className="opacity-50" />
            </div>
            <div className="text-center">
              <h3 className="font-semibold">{step.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
