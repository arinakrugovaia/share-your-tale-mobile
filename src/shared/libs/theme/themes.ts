import { AppTheme, AppThemeId } from '@shared/libs/theme/types'
import {
  APP_DARK_COLOR_THEME,
  APP_LIGHT_COLOR_THEME,
} from '@shared/libs/theme/styles'

export const APP_LIGHT_THEME_ID: AppThemeId = 'app-light-theme'

export const APP_DARK_THEME_ID: AppThemeId = 'app-dark-theme'

export const APP_LIGHT_THEME: AppTheme = {
  color: APP_LIGHT_COLOR_THEME,
  id: APP_LIGHT_THEME_ID,
}

export const APP_DARK_THEME: AppTheme = {
  color: APP_DARK_COLOR_THEME,
  id: APP_DARK_THEME_ID,
}

export const APP_THEMES: Record<AppThemeId, AppTheme> = {
  [APP_LIGHT_THEME_ID]: APP_LIGHT_THEME,
  [APP_DARK_THEME_ID]: APP_DARK_THEME,
} as const
