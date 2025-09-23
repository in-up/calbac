'use client'

import { useState, useEffect, useRef } from 'react'

interface EditableFieldProps {
  initialValue: string
  onSave: (value: string) => void
  className?: string
  as?: 'input' | 'textarea'
}

export function EditableField({ initialValue, onSave, className, as = 'input' }: EditableFieldProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [value, setValue] = useState(initialValue)
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null)

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  const handleSave = () => {
    setIsEditing(false)
    if (value.trim() !== initialValue) {
      onSave(value.trim())
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      handleSave()
    }
    if (e.key === 'Escape') {
      setValue(initialValue)
      setIsEditing(false)
    }
  }

  if (isEditing) {
    const commonProps = {
      ref: inputRef as any,
      value: value,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValue(e.target.value),
      onBlur: handleSave,
      onKeyDown: handleKeyDown,
      className: `${className} bg-transparent border border-blue-500 rounded-md px-1 -mx-1`,
    }
    if (as === 'textarea') {
      return <textarea {...commonProps} rows={3} />
    }
    return <input {...commonProps} />
  }

  return (
    <span onClick={() => setIsEditing(true)} className={`${className} cursor-pointer hover:bg-muted/80 px-1 -mx-1 rounded-md`}>
      {initialValue || <span className="text-muted-foreground">-</span>}
    </span>
  )
}
