export interface AppColorTheme {
  background: {
    primary: string
    secondary: string
    tertiary: string
  }

  overlay: {
    primary: string
  }

  text: {
    primary: string
    secondary: string
    tertiary: string
    contrast: string
    onColor: string
    accent: string
    positive: string
    negative: string
    disabled: string
  }

  stroke: {
    default: string
    accent: string
    disabled: string
    positive: string
    negative: string
    underline: string
  }

  icon: {
    primary: string
    secondary: string
    tertiary: string
    contrast: string
    onColor: string
    accent: string
    positive: string
    negative: string
    disabled: string
    initial: string
  }

  control: {
    primary: {
      initial: string
      loading: string
      pressed: string
      disabled: string
    }
    secondary: {
      initial: string
      loading: string
      pressed: string
      disabled: string
    }
    text: {
      initial: string
      pressed: string
      disabled: string
    }
    textAccent: {
      initial: string
      pressed: string
      disabled: string
    }
    icon: {
      initial: string
      pressed: string
      disabled: string
    }
    iconAccent: {
      initial: string
      pressed: string
      disabled: string
    }
    tab: {
      initial: string
      active: string
    }
    negativeUniversal: string
  }
  surface: {
    default: string
    secondary: string
    accent: string
  }
}

export type AppThemeId = 'app-light-theme' | 'app-dark-theme'

export interface AppTheme {
  id: AppThemeId
  color: AppColorTheme
}

export interface AppProvidedValue {
  theme: AppTheme
  toggleTheme: () => void
}

export interface CommonAppThemeType {
  theme: AppTheme
}
