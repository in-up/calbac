# Calbac - AI 기반 캘린더 자동 생성 웹앱

Calbac은 사용자가 클립보드의 텍스트나 이미지를 붙여넣기만 하면, AI가 이를 분석하여 캘린더(.ics) 파일을 자동으로 생성해주는 웹 애플리케이션입니다.

## 주요 기능

### ✨ 현재 구현된 기능
- **Zero-Effort 인터페이스**: 텍스트/이미지 붙여넣기 및 드래그 앤 드롭 지원
- **AI 일정 추출**: 비정형 데이터에서 구조화된 일정 정보 추출 (목업 데이터 사용)
- **카드 형태 결과 표시**: 추출된 일정을 직관적인 카드 뷰로 표시
- **일정 편집**: 개별 일정 수정 기능
- **ICS 파일 생성**: 개별 또는 전체 일정을 .ics 파일로 다운로드
- **기록 관리**: 사이드바를 통한 과거 생성 기록 관리 (localStorage 기반)
- **반응형 디자인**: 모바일 및 데스크톱 환경 지원

### 🚧 구현 예정 기능
- **실제 AI 연동**: GPT-5 nano API를 통한 실제 일정 추출
- **OCR 기능**: Tesseract.js를 통한 이미지 텍스트 추출
- **데이터베이스 연동**: Vercel KV를 통한 사용자 기록 저장
- **사용자 인증**: 소셜 로그인 및 다기기 동기화
- **캘린더 서비스 연동**: Google Calendar, Apple Calendar 연동

## 기술 스택

- **프론트엔드**: Next.js 14+, TypeScript, React
- **스타일링**: Tailwind CSS, shadcn/ui
- **상태 관리**: Zustand (localStorage 연동)
- **날짜 처리**: date-fns
- **아이콘**: Lucide React
- **배포**: Vercel

## 프로젝트 구조

\`\`\`
├── app/
│   ├── api/generate-calendar/     # API 라우트 (구현 예정)
│   ├── globals.css               # 글로벌 스타일 (녹색 테마)
│   ├── layout.tsx               # 루트 레이아웃
│   └── page.tsx                 # 메인 페이지
├── components/
│   ├── ui/                      # shadcn/ui 컴포넌트
│   ├── event-card.tsx           # 개별 일정 카드
│   ├── event-cards-list.tsx     # 일정 카드 리스트
│   ├── event-edit-modal.tsx     # 일정 편집 모달
│   ├── history-sidebar.tsx      # 기록 사이드바
│   └── paste-area.tsx           # 붙여넣기 영역
├── hooks/
│   ├── use-calendar-api.ts      # 실제 API 호출 훅 (구현 예정)
│   ├── use-ics-download.ts      # ICS 다운로드 훅
│   └── use-mock-api.ts          # 목업 API 훅
├── lib/
│   ├── ics-generator.ts         # ICS 파일 생성 유틸리티
│   └── utils.ts                 # 공통 유틸리티
├── mocks/
│   └── calendar-events.ts       # 목업 데이터
├── store/
│   └── app-store.ts             # Zustand 스토어
└── types/
    └── calendar.ts              # TypeScript 타입 정의
\`\`\`

## 개발 가이드

### 로컬 개발 환경 설정

\`\`\`bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
\`\`\`

### 주요 컴포넌트 설명

1. **PasteArea**: 중앙의 붙여넣기 영역, 텍스트/이미지 입력 처리
2. **EventCard**: 개별 일정을 표시하는 카드 컴포넌트
3. **HistorySidebar**: 과거 생성 기록을 관리하는 사이드바
4. **EventEditModal**: 일정 편집을 위한 모달 다이얼로그

### 상태 관리

- **Zustand**: 클라이언트 상태 관리
- **localStorage**: 사용자 기록 영구 저장
- **목업 데이터**: 개발 단계에서 실제 API 대신 사용

## 다음 단계 구현 가이드

### 1. AI API 연동
\`\`\`typescript
// hooks/use-calendar-api.ts에서 실제 API 호출 구현
const response = await fetch('/api/generate-calendar', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ text: data.content }),
});
\`\`\`

### 2. OCR 기능 추가
\`\`\`typescript
// Tesseract.js를 사용한 이미지 텍스트 추출
import Tesseract from 'tesseract.js';

const { data: { text } } = await Tesseract.recognize(imageFile, 'kor+eng');
\`\`\`

### 3. 데이터베이스 연동
\`\`\`typescript
// Vercel KV를 사용한 데이터 저장
import { kv } from '@vercel/kv';

await kv.set(`log:${uuid}`, {
  inputData: text,
  outputData: events,
  createdAt: new Date().toISOString()
});
\`\`\`

## 라이선스

MIT License
