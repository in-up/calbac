'use client'

import { useAppStore, type Locale } from "@/store/app-store"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Import dictionaries directly for simplicity for now
import ko from "@/dictionaries/ko.json"
import en from "@/dictionaries/en.json"

const dictionaries = { ko, en }

export default function SettingsPage() {
  const { language, setLanguage } = useAppStore()

  // A simple dictionary getter based on the current language
  const t = dictionaries[language] || ko

  const languageOptions: { value: Locale; label: string }[] = [
    { value: "ko", label: t["settings.language.korean"] },
    { value: "en", label: t["settings.language.english"] },
    { value: "zh-CN", label: t["settings.language.chinese_simplified"] },
    { value: "zh-TW", label: t["settings.language.chinese_traditional"] },
    { value: "ja", label: t["settings.language.japanese"] },
  ]

  return (
    <div className="flex-1 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>{t["settings.title"]}</CardTitle>
          <CardDescription>{t["settings.language.description"]}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="language-select">{t["settings.language.label"]}</Label>
              <Select value={language} onValueChange={(value: Locale) => setLanguage(value)}>
                <SelectTrigger id="language-select">
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  {languageOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
