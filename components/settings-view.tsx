'use client'

import { useAppStore, type Locale } from "@/store/app-store"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

// Dictionaries for multilingual support
const dictionaries = {
  ko: {
    "settings.title": "옵션",
    "settings.language.description": "앱의 표시 언어를 변경합니다.",
    "settings.language.label": "언어",
    "settings.language.korean": "한국어",
    "settings.language.english": "English",
    "settings.language.chinese_simplified": "简体中文",
    "settings.language.chinese_traditional": "繁體中文",
    "settings.language.japanese": "日本語",
    "settings.storage.label": "로컬 저장소 사용",
    "settings.storage.description": "'기록 보기' 기능과 언어 설정을 위해 브라우저에 데이터를 저장합니다. 비활성화하면 모든 기록이 삭제됩니다.",
  },
  en: {
    "settings.title": "Settings",
    "settings.language.description": "Change the display language of the app.",
    "settings.language.label": "Language",
    "settings.language.korean": "Korean",
    "settings.language.english": "English",
    "settings.language.chinese_simplified": "Simplified Chinese",
    "settings.language.chinese_traditional": "Traditional Chinese",
    "settings.language.japanese": "Japanese",
    "settings.storage.label": "Use Local Storage",
    "settings.storage.description": "Save data to your browser for the 'History' feature and language settings. Disabling this will clear all history.",
  },
}

// Mapping from locale to country code for Tossface flags
const localeToFlag: Record<Locale, string> = {
  ko: "kr",
  en: "us",
  "zh-CN": "cn",
  "zh-TW": "tw",
  ja: "jp",
}

export function SettingsView() {
  const { language, setLanguage, useLocalStorage, setUseLocalStorage } = useAppStore()

  const t = dictionaries[language] || dictionaries.ko

  const languageOptions: { value: Locale; label: string }[] = [
    { value: "ko", label: t["settings.language.korean"] },
    { value: "en", label: t["settings.language.english"] },
    { value: "zh-CN", label: t["settings.language.chinese_simplified"] },
    { value: "zh-TW", label: t["settings.language.chinese_traditional"] },
    { value: "ja", label: t["settings.language.japanese"] },
  ]

  const renderFlag = (locale: Locale) => (
    <i className={`tossface-flag tossface-flag--${localeToFlag[locale]} mr-2`} />
  )

  return (
    <div className="w-full max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">{t["settings.title"]}</h2>
      <div className="space-y-8">
        {/* Language Settings */}
        <div className="flex items-start justify-between">
          <div className="flex-1 pr-8">
            <Label htmlFor="language-select" className="text-lg font-semibold">{t["settings.language.label"]}</Label>
            <p className="text-sm text-muted-foreground mt-1">
              {t["settings.language.description"]}
            </p>
          </div>
          <Select value={language} onValueChange={(value: Locale) => setLanguage(value)}>
            <SelectTrigger id="language-select" className="w-[220px]">
              <SelectValue asChild>
                <div className="flex items-center">
                  {renderFlag(language)}
                  {languageOptions.find(opt => opt.value === language)?.label}
                </div>
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {languageOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  <div className="flex items-center">
                    {renderFlag(option.value)}
                    {option.label}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Local Storage Settings */}
        <div className="flex items-start justify-between">
          <div className="flex-1 pr-8">
            <Label htmlFor="local-storage-switch" className="text-lg font-semibold">{t["settings.storage.label"]}</Label>
            <p className="text-sm text-muted-foreground mt-1">
              {t["settings.storage.description"]}
            </p>
          </div>
          <div className="flex items-center h-10">
            <Switch 
              id="local-storage-switch" 
              checked={useLocalStorage} 
              onCheckedChange={setUseLocalStorage}
            />
          </div>
        </div>

      </div>
    </div>
  )
}