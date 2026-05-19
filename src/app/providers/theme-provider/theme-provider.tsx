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
  const [themeId, setThemeId] = useState<AppThemeId>(APP_LIGHT_THEME_ID)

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

      const nextThemeId =
        prev === APP_LIGHT_THEME_ID ? APP_DARK_THEME_ID : APP_LIGHT_THEME_ID

      themeStorage.setTheme(nextThemeId)

      return nextThemeId
    })
  }, [])

  const theme = APP_THEMES[themeId]

  const value = useMemo(() => {
    return {
      theme,
      toggleTheme,
    }
  }, [theme, toggleTheme])

  return (
    <AppThemeContext.Provider value={value}>
      {children}
    </AppThemeContext.Provider>
  )
}
