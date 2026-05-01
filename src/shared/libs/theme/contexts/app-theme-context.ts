import { createContext } from 'react'
import { AppProvidedValue } from '@shared/libs/theme/types'
import { APP_LIGHT_THEME } from '@shared/libs/theme/themes'

export const AppThemeContext = createContext<AppProvidedValue>({
  theme: APP_LIGHT_THEME,
  toggleTheme: () => {},
})
