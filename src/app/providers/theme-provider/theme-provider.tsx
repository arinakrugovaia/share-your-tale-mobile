import { ReactNode, useCallback, useEffect, useMemo, useState } from 'react'
import {
  APP_DARK_THEME_ID,
  APP_LIGHT_THEME_ID,
  APP_THEMES,
  AppThemeContext,
  AppThemeId,
} from '@shared/libs/theme'
import { themeStorage } from '@shared/storage'

type ThemeProviderProps = {
  children: ReactNode
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [themeId, setThemeId] = useState<AppThemeId | null>(null)

  useEffect(() => {
    const init = async () => {
      const storedThemeId = await themeStorage.getTheme()

      if (storedThemeId) {
        setThemeId(storedThemeId)
      }
    }

    init()
  }, [])

  const toggleTheme = useCallback(() => {
    setThemeId((prev) => {
      if (!prev) return APP_LIGHT_THEME_ID

      return prev === APP_LIGHT_THEME_ID
        ? APP_DARK_THEME_ID
        : APP_LIGHT_THEME_ID
    })
  }, [])

  useEffect(() => {
    if (themeId) {
      themeStorage.setTheme(themeId)
    }
  }, [themeId])

  const theme = themeId ? APP_THEMES[themeId] : null

  const value = useMemo(() => {
    if (!theme) return null

    return {
      theme,
      toggleTheme,
    }
  }, [theme, toggleTheme])

  if (!value) return null

  return (
    <AppThemeContext.Provider value={value}>
      {children}
    </AppThemeContext.Provider>
  )
}
