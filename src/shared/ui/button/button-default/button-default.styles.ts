import {
  APP_BORDER_RADIUS,
  APP_LIGHT_THEME_ID,
  APP_SPACING,
  AppTheme,
} from '@shared/libs/theme'
import {
  ButtonDefaultSize,
  ButtonDefaultState,
  ButtonDefaultVariant,
} from './button-default'
import { StyleSheet } from 'react-native'

type StyleProps = {
  theme: AppTheme
  variant: ButtonDefaultVariant
  size: ButtonDefaultSize
  state: ButtonDefaultState
}

export const getStyles = ({ theme, variant, size, state }: StyleProps) => {
  const variantStyles = getVariantStyles(theme)
  const sizeStyles = getSizeStyles()
  const commonStyles = getCommonStyles()

  const variantStyle = variantStyles[variant]

  const sizeStyle = sizeStyles[size]

  return {
    rootStyles: [commonStyles.root, sizeStyle.root, variantStyle.root[state]],
    viewStyles: [commonStyles.view],
    textStyles: variantStyle.text[state],
    slotColor: variantStyle.text[state].color,
  }
}

const getCommonStyles = () => {
  return StyleSheet.create({
    root: {
      justifyContent: 'center',
      backgroundColor: 'transparent',
    },
    view: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: APP_SPACING[8],
    },
  })
}

const getVariantStyles = (theme: AppTheme) => {
  const isLight = theme.id === APP_LIGHT_THEME_ID

  const primaryRoot = StyleSheet.create({
    initial: {
      backgroundColor: theme.color.control.primary.initial,
    },
    pressed: {
      backgroundColor: theme.color.control.primary.pressed,
    },
    loading: {
      backgroundColor: theme.color.control.primary.loading,
    },
    disabled: {
      backgroundColor: theme.color.control.primary.disabled,
    },
    delete: {
      backgroundColor: theme.color.control.primary.initial,
    },
  })

  const primaryText = StyleSheet.create({
    initial: {
      color: isLight ? theme.color.text.onColor : theme.color.text.accent,
    },
    pressed: {
      color: isLight ? theme.color.text.onColor : theme.color.text.contrast,
    },
    loading: {
      color: isLight ? theme.color.text.onColor : theme.color.text.accent,
    },
    disabled: {
      color: isLight ? theme.color.text.secondary : theme.color.text.tertiary,
    },
    delete: {
      color: theme.color.text.negative,
    },
  })

  const secondaryRoot = StyleSheet.create({
    initial: {
      backgroundColor: theme.color.control.secondary.initial,
    },
    pressed: {
      backgroundColor: theme.color.control.secondary.pressed,
    },
    loading: {
      backgroundColor: theme.color.control.secondary.loading,
    },
    disabled: {
      backgroundColor: theme.color.control.secondary.disabled,
    },
    delete: {
      backgroundColor: theme.color.control.secondary.initial,
    },
  })

  const secondaryText = StyleSheet.create({
    initial: {
      color: theme.color.text.accent,
    },
    pressed: {
      color: isLight ? theme.color.text.onColor : theme.color.text.contrast,
    },
    loading: {
      color: theme.color.text.accent,
    },
    disabled: {
      color: isLight ? theme.color.text.secondary : theme.color.text.tertiary,
    },
    delete: {
      color: theme.color.text.negative,
    },
  })

  return {
    primary: { root: primaryRoot, text: primaryText },
    secondary: { root: secondaryRoot, text: secondaryText },
  }
}

const getSizeStyles = () => {
  const small = StyleSheet.create({
    root: {
      width: '100%',
      maxWidth: 150,
      minHeight: 44,
      paddingHorizontal: APP_SPACING[16],
      borderRadius: APP_BORDER_RADIUS.medium,
    },
  })

  const medium = StyleSheet.create({
    root: {
      width: '100%',
      minHeight: 44,
      paddingHorizontal: APP_SPACING[16],
      borderRadius: APP_BORDER_RADIUS.medium,
    },
  })

  const large = StyleSheet.create({
    root: {
      width: '100%',
      minHeight: 56,
      paddingHorizontal: APP_SPACING[16],
      borderRadius: APP_BORDER_RADIUS.large,
    },
  })

  return {
    small,
    medium,
    large,
  }
}
