'use client'

import { useState, useCallback, useEffect } from 'react'
import { type Locale, defaultLocale, messages } from './locales'

export function useTranslation() {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale)

  useEffect(() => {
    const saved = localStorage.getItem('locale') as Locale | null
    if (saved && messages[saved]) {
      setLocaleState(saved)
      document.documentElement.lang = saved
    }
  }, [])

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale)
    localStorage.setItem('locale', newLocale)
    document.documentElement.lang = newLocale
  }, [])

  // 取文案：先取当前语言，缺失则回退英语，再缺失则显示 key 本身
  const t = useCallback(
    (key: string): string => {
      return messages[locale]?.[key] || messages[defaultLocale]?.[key] || key
    },
    [locale]
  )

  return { t, locale, setLocale }
}
