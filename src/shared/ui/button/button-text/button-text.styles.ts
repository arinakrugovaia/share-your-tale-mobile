import { AppTheme } from '@shared/libs/theme'
import { ButtonTextState, ButtonTextVariant } from './button-text'
import { StyleSheet } from 'react-native'
import { moderateScale, verticalScale } from '@shared/libs/styles'

type StyleProps = {
  theme: AppTheme
  variant: ButtonTextVariant
  state: ButtonTextState
}

export const getStyles = ({ theme, variant, state }: StyleProps) => {
  const variantStyles = getVariantStyles(theme)
  const variantStyle = variantStyles[variant][state]

  return {
    rootStyles: commonStyles.root,
    viewStyles: commonStyles.view,
    contentColor: variantStyle.color,
    underline: [
      commonStyles.underline,
      { backgroundColor: variantStyle.color },
    ],
  }
}

const commonStyles = StyleSheet.create({
  root: {
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  view: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(8),
  },
  underline: {
    width: '100%',
    height: 1,
    marginTop: verticalScale(4),
  },
})

const getVariantStyles = (theme: AppTheme) => {
  const base = StyleSheet.create({
    initial: {
      color: theme.color.control.text.initial,
    },
    pressed: {
      color: theme.color.control.text.pressed,
    },
    disabled: {
      color: theme.color.control.text.disabled,
    },
  })

  const accent = StyleSheet.create({
    initial: {
      color: theme.color.control.textAccent.initial,
    },
    pressed: {
      color: theme.color.control.textAccent.pressed,
    },
    disabled: {
      color: theme.color.control.textAccent.disabled,
    },
  })

  const danger = StyleSheet.create({
    initial: {
      color: theme.color.control.negativeUniversal,
    },
    pressed: {
      color: theme.color.control.negativeUniversal,
    },
    disabled: {
      color: theme.color.control.negativeUniversal,
    },
  })

  return {
    base,
    accent,
    danger,
  }
}
