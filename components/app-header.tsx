'use client'

import Image from "next/image"
import { useTheme } from "next-themes"
import { useAppStore, ActiveView } from "@/store/app-store"
import { Tab } from '@headlessui/react'
import { Fragment, useEffect, useState } from 'react'
import ko from "@/dictionaries/ko.json"
import en from "@/dictionaries/en.json"

const dictionaries = { ko, en }

export function AppHeader() {
  const { language, clearCurrentEvents, activeView, setActiveView } = useAppStore()
  const { resolvedTheme } = useTheme()
  const [logoSrc, setLogoSrc] = useState("/logo.png")

  const t = dictionaries[language] || dictionaries.ko

  useEffect(() => {
    setLogoSrc(resolvedTheme === 'dark' ? '/logo-white.png' : '/logo.png')
  }, [resolvedTheme])

  const handleTabChange = (view: ActiveView) => {
    setActiveView(view)
    if (view === 'main') {
      clearCurrentEvents()
    }
  }

  const getSelectedIndex = () => {
    switch (activeView) {
      case 'main':
        return 0
      case 'usage':
        return 1
      case 'settings':
        return 2
      default:
        return 0
    }
  }

  return (
    <div className="w-full">
      <div className="relative mx-auto flex max-w-fit items-center gap-1 rounded-full bg-muted/50 p-1 backdrop-blur-md">
        <button
          className="flex flex-shrink-0 items-center gap-2 py-1 pl-3 pr-2"
          onClick={() => handleTabChange('main')}
        >
          <Image src={logoSrc} alt="Calbac Logo" width={20} height={20} />
          <span className="" style={{ fontFamily: 'PDH, sans-serif' }}>{t["logo.text"]}</span>
        </button>

        <div className="hidden items-center md:flex">
          <Tab.Group selectedIndex={getSelectedIndex()}>
            <Tab.List className="flex items-center gap-1">
              <Tab as={Fragment}>
                {({ selected }) => (
                  <button
                    onClick={() => handleTabChange('main')}
                    className={`px-3 py-2 text-sm font-medium rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                      selected 
                        ? 'bg-background text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {t["header.menu.extract"]}
                  </button>
                )}
              </Tab>
              <Tab as={Fragment}>
                 {({ selected }) => (
                  <button
                    onClick={() => handleTabChange('usage')}
                    className={`px-3 py-2 text-sm font-medium rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                      selected
                        ? 'bg-background text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {t["header.menu.usage"]}
                  </button>
                )}
              </Tab>
              <Tab as={Fragment}>
                {({ selected }) => (
                  <button
                    onClick={() => handleTabChange('settings')}
                    className={`px-3 py-2 text-sm font-medium rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                      selected
                        ? 'bg-background text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {t["header.menu.settings"]}
                  </button>
                )}
              </Tab>
            </Tab.List>
          </Tab.Group>
        </div>
      </div>
    </div>
  )
}
