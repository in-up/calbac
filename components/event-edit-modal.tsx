"use client"

import React from "react"

import { useState } from "react"
import type { CalendarEvent } from "@/types/calendar"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Calendar, Clock, MapPin, FileText } from "lucide-react"

interface EventEditModalProps {
  event: CalendarEvent | null
  isOpen: boolean
  onClose: () => void
  onSave: (event: CalendarEvent) => void
}

export function EventEditModal({ event, isOpen, onClose, onSave }: EventEditModalProps) {
  const [formData, setFormData] = useState<CalendarEvent | null>(event)

  // Update form data when event changes
  React.useEffect(() => {
    setFormData(event)
  }, [event])

  if (!formData) return null

  const handleSave = () => {
    onSave(formData)
    onClose()
  }

  const formatDateTimeLocal = (isoString: string) => {
    const date = new Date(isoString)
    return date.toISOString().slice(0, 16)
  }

  const handleDateTimeChange = (field: "startDate" | "endDate", value: string) => {
    const isoString = new Date(value).toISOString()
    setFormData((prev) => (prev ? { ...prev, [field]: isoString } : null))
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            일정 수정
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              제목
            </Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData((prev) => (prev ? { ...prev, title: e.target.value } : null))}
              placeholder="일정 제목을 입력하세요"
            />
          </div>

          {/* Start Date */}
          <div className="space-y-2">
            <Label htmlFor="startDate" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              시작 일시
            </Label>
            <Input
              id="startDate"
              type="datetime-local"
              value={formatDateTimeLocal(formData.startDate)}
              onChange={(e) => handleDateTimeChange("startDate", e.target.value)}
            />
          </div>

          {/* End Date */}
          <div className="space-y-2">
            <Label htmlFor="endDate" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              종료 일시
            </Label>
            <Input
              id="endDate"
              type="datetime-local"
              value={formatDateTimeLocal(formData.endDate)}
              onChange={(e) => handleDateTimeChange("endDate", e.target.value)}
            />
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="location" className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              장소
            </Label>
            <Input
              id="location"
              value={formData.location || ""}
              onChange={(e) => setFormData((prev) => (prev ? { ...prev, location: e.target.value || null } : null))}
              placeholder="장소를 입력하세요 (선택사항)"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">설명</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData((prev) => (prev ? { ...prev, description: e.target.value } : null))}
              placeholder="일정에 대한 추가 설명을 입력하세요"
              rows={3}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            취소
          </Button>
          <Button onClick={handleSave}>저장</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
