import { ReactNode, useMemo, useState } from 'react'
import {
  APP_DARK_THEME_ID,
  APP_LIGHT_THEME_ID,
  APP_THEMES,
  AppThemeContext,
  AppThemeId,
} from '@shared/libs/theme'

type ThemeProviderProps = {
  children: ReactNode
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [themeId, setThemeId] = useState<AppThemeId>(APP_LIGHT_THEME_ID)

  const toggleTheme = () => {
    setThemeId((prev) =>
      prev === APP_LIGHT_THEME_ID ? APP_DARK_THEME_ID : APP_LIGHT_THEME_ID,
    )
  }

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
