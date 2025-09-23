'use client'

import { useTheme } from "next-themes"
import { useAppStore, type Locale } from "@/store/app-store"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import ko from "@/dictionaries/ko.json"
import en from "@/dictionaries/en.json"

const dictionaries = { ko, en }

export function SettingsView() {
  const { language, setLanguage, useLocalStorage, setUseLocalStorage } = useAppStore()
  const { theme, setTheme } = useTheme()

  const t = dictionaries[language] || dictionaries.ko

  const languageOptions: { value: Locale; label: string; emoji: string }[] = [
    { value: "ko", label: t["settings.language.korean"], emoji: "🇰🇷" },
    { value: "en", label: t["settings.language.english"], emoji: "🇺🇸" },
    { value: "zh-CN", label: t["settings.language.chinese_simplified"], emoji: "🇨🇳" },
    { value: "zh-TW", label: t["settings.language.chinese_traditional"], emoji: "🇹🇼" },
    { value: "ja", label: t["settings.language.japanese"], emoji: "🇯🇵" },
  ]

  const themeOptions = [
    { value: "system", label: t["settings.theme.system"] },
    { value: "light", label: t["settings.theme.light"] },
    { value: "dark", label: t["settings.theme.dark"] },
  ]

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="space-y-8">
        {/* Language Settings */}
        <div className="flex items-start justify-between">
          <div className="flex-1 pr-8">
            <Label htmlFor="language-select" className="text-base font-semibold">{t["settings.language.label"]}</Label>
            <p className="text-sm text-muted-foreground mt-1">
              {t["settings.language.description"]}
            </p>
          </div>
          <Select value={language} onValueChange={(value: Locale) => setLanguage(value)}>
            <SelectTrigger id="language-select" className="w-[220px]">
              <SelectValue asChild>
                <div className="flex items-center">
                  <span className="mr-2 font-tossface">{languageOptions.find(opt => opt.value === language)?.emoji}</span>
                  {languageOptions.find(opt => opt.value === language)?.label}
                </div>
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {languageOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  <div className="flex items-center">
                    <span className="mr-2 font-tossface">{option.emoji}</span>
                    {option.label}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Theme Settings */}
        <div className="flex items-start justify-between">
          <div className="flex-1 pr-8">
            <Label htmlFor="theme-select" className="text-base font-semibold">{t["settings.theme.label"]}</Label>
            <p className="text-sm text-muted-foreground mt-1">
              {t["settings.theme.description"]}
            </p>
          </div>
          <Select value={theme} onValueChange={setTheme}>
            <SelectTrigger id="theme-select" className="w-[220px]">
              <SelectValue placeholder={t["settings.theme.system"]} />
            </SelectTrigger>
            <SelectContent>
              {themeOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Local Storage Settings */}
        <div className="flex items-start justify-between">
          <div className="flex-1 pr-8">
            <Label htmlFor="local-storage-switch" className="text-base font-semibold">{t["settings.storage.label"]}</Label>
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