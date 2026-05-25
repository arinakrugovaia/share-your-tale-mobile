import * as SecureStore from 'expo-secure-store'
import { AppThemeId } from '@shared/libs/theme'

const THEME_KEY = 'app-theme'

export const themeStorage = {
  async getTheme() {
    return SecureStore.getItemAsync(THEME_KEY) as Promise<AppThemeId | null>
  },

  async setTheme(themeId: AppThemeId) {
    return SecureStore.setItemAsync(THEME_KEY, themeId)
  },
}
