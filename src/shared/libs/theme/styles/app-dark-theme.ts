import { AppColorTheme } from '@shared/libs/theme/types'
import { APP_COLOR } from '@shared/libs/theme/tokens'

export const APP_DARK_COLOR_THEME: AppColorTheme = {
  background: {
    primary: APP_COLOR.grayscale[800],
    secondary: APP_COLOR.grayscale[700],
    tertiary: APP_COLOR.grayscale[600],
  },

  overlay: {
    primary: 'rgba(48,48,48,0.8)',
  },

  text: {
    primary: APP_COLOR.grayscale[0],
    secondary: APP_COLOR.grayscale[400],
    tertiary: APP_COLOR.grayscale[500],
    contrast: APP_COLOR.grayscale[800],
    onColor: APP_COLOR.grayscale[0],
    accent: APP_COLOR.accent[100],
    positive: APP_COLOR.accent[100],
    negative: APP_COLOR.red[100],
    disabled: APP_COLOR.grayscale[500],
  },

  stroke: {
    default: APP_COLOR.grayscale[500],
    accent: APP_COLOR.grayscale[0],
    disabled: APP_COLOR.grayscale[600],
    positive: APP_COLOR.accent[100],
    negative: APP_COLOR.red[100],
    underline: APP_COLOR.accent[100],
  },

  icon: {
    primary: APP_COLOR.grayscale[0],
    secondary: APP_COLOR.grayscale[200],
    tertiary: APP_COLOR.grayscale[500],
    contrast: APP_COLOR.grayscale[800],
    onColor: APP_COLOR.grayscale[0],
    accent: APP_COLOR.accent[100],
    positive: APP_COLOR.accent[100],
    negative: APP_COLOR.red[100],
    disabled: APP_COLOR.grayscale[500],
    initial: APP_COLOR.grayscale[600],
  },

  control: {
    primary: {
      initial: APP_COLOR.grayscale[600],
      loading: APP_COLOR.grayscale[600],
      pressed: APP_COLOR.accent[100],
      disabled: APP_COLOR.grayscale[600],
    },
    secondary: {
      initial: APP_COLOR.grayscale[800],
      loading: APP_COLOR.grayscale[800],
      pressed: APP_COLOR.accent[100],
      disabled: APP_COLOR.grayscale[800],
    },
    text: {
      initial: APP_COLOR.grayscale[0],
      pressed: APP_COLOR.accent[100],
      disabled: APP_COLOR.grayscale[500],
    },
    textAccent: {
      initial: APP_COLOR.accent[100],
      pressed: APP_COLOR.green[100],
      disabled: APP_COLOR.grayscale[500],
    },
    icon: {
      initial: APP_COLOR.grayscale[600],
      pressed: APP_COLOR.accent[100],
      disabled: APP_COLOR.grayscale[600],
    },
    iconAccent: {
      initial: APP_COLOR.accent[100],
      pressed: APP_COLOR.grayscale[800],
      disabled: APP_COLOR.grayscale[800],
    },
    tab: {
      initial: APP_COLOR.grayscale[700],
      active: APP_COLOR.accent[100],
    },
    negativeUniversal: APP_COLOR.red[100],
  },
  surface: {
    default: APP_COLOR.grayscale[600],
    secondary: APP_COLOR.grayscale[800],
    accent: APP_COLOR.accent[100],
  },
}
