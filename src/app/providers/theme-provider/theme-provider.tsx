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

  const toggleTheme = useCallback(async () => {
    const nextId =
      themeId === APP_LIGHT_THEME_ID ? APP_DARK_THEME_ID : APP_LIGHT_THEME_ID

    setThemeId(nextId)
    await themeStorage.setTheme(nextId)
  }, [themeId])

  const theme = APP_THEMES[themeId]

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
    }),
    [theme],
  )

  return (
    <AppThemeContext.Provider value={value}>
      {children}
    </AppThemeContext.Provider>
  )
}
