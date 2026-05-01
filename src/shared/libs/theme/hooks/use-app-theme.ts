import { useContext } from 'react'
import { AppThemeContext } from '@shared/libs/theme/contexts'

export const useAppTheme = () => {
  const context = useContext(AppThemeContext)

  if (!context) {
    throw new Error('useAppTheme must be used within ThemeProvider')
  }

  return context
}
