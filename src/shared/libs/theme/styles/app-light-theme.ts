import { AppColorTheme } from '@shared/libs/theme/types'
import { APP_COLOR } from '@shared/libs/theme/tokens'

export const APP_LIGHT_COLOR_THEME: AppColorTheme = {
  background: {
    primary: APP_COLOR.grayscale[0],
    secondary: APP_COLOR.grayscale[100],
    tertiary: APP_COLOR.grayscale[200],
  },

  overlay: {
    primary: 'rgba(48,48,48,0.8)',
  },

  text: {
    primary: APP_COLOR.grayscale[800],
    secondary: APP_COLOR.grayscale[400],
    tertiary: APP_COLOR.grayscale[200],
    contrast: APP_COLOR.grayscale[0],
    onColor: APP_COLOR.grayscale[0],
    accent: APP_COLOR.accent[200],
    positive: APP_COLOR.accent[200],
    negative: APP_COLOR.red[100],
    disabled: APP_COLOR.grayscale[500],
  },

  stroke: {
    default: APP_COLOR.accent[200],
    accent: APP_COLOR.grayscale[800],
    disabled: APP_COLOR.grayscale[400],
    positive: APP_COLOR.accent[200],
    negative: APP_COLOR.red[100],
    underline: APP_COLOR.accent[200],
  },

  icon: {
    primary: APP_COLOR.grayscale[800],
    secondary: APP_COLOR.grayscale[400],
    tertiary: APP_COLOR.grayscale[200],
    contrast: APP_COLOR.grayscale[0],
    onColor: APP_COLOR.grayscale[0],
    accent: APP_COLOR.accent[200],
    positive: APP_COLOR.accent[200],
    negative: APP_COLOR.red[100],
    disabled: APP_COLOR.grayscale[500],
    initial: APP_COLOR.grayscale[300],
  },

  control: {
    primary: {
      initial: APP_COLOR.accent[200],
      loading: APP_COLOR.accent[200],
      pressed: APP_COLOR.accent[300],
      disabled: APP_COLOR.grayscale[200],
    },
    secondary: {
      initial: APP_COLOR.grayscale[0],
      loading: APP_COLOR.grayscale[0],
      pressed: APP_COLOR.accent[200],
      disabled: APP_COLOR.grayscale[200],
    },
    text: {
      initial: APP_COLOR.grayscale[800],
      pressed: APP_COLOR.accent[300],
      disabled: APP_COLOR.grayscale[200],
    },
    textAccent: {
      initial: APP_COLOR.accent[200],
      pressed: APP_COLOR.accent[300],
      disabled: APP_COLOR.grayscale[200],
    },
    icon: {
      initial: APP_COLOR.grayscale[200],
      pressed: APP_COLOR.accent[300],
      disabled: APP_COLOR.grayscale[200],
    },
    iconAccent: {
      initial: APP_COLOR.accent[200],
      pressed: APP_COLOR.accent[300],
      disabled: APP_COLOR.grayscale[200],
    },
    tab: {
      initial: APP_COLOR.grayscale[100],
      active: APP_COLOR.accent[200],
    },
    negativeUniversal: APP_COLOR.red[100],
  },
  surface: {
    default: APP_COLOR.grayscale[200],
    secondary: APP_COLOR.grayscale[400],
    accent: APP_COLOR.accent[200],
  },
}
