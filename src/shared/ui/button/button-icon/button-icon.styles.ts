import { APP_LIGHT_THEME_ID, AppTheme } from '@shared/libs/theme'
import { APP_BORDER_RADIUS, moderateScale } from '@shared/libs/styles'
import { ButtonIconState, ButtonIconVariant } from './button-icon'
import { StyleSheet } from 'react-native'

type StyleProps = {
  theme: AppTheme
  variant: ButtonIconVariant
  state: ButtonIconState
}

export const getStyles = ({ theme, variant, state }: StyleProps) => {
  const circleStyles = getCircleStyles(theme)
  const iconColors = getIconColors(theme)
  const iconSize = getIconSize(variant)

  const iconColor = iconColors[variant][state]
  const circleStyle = circleStyles[variant][state]

  return {
    rootStyles: commonStyles.root,
    viewStyles: [commonStyles.view, circleStyle],
    iconColor,
    iconSize: moderateScale(iconSize),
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
  },
})

const getIconSize = (variant: ButtonIconVariant) => {
  switch (variant) {
    case 'circleS':
      return 14
    case 'circleM':
      return 22
    case 'circleL':
    case 'base':
    default:
      return 24
  }
}

const getIconColors = (theme: AppTheme) => {
  const isLight = theme.id === APP_LIGHT_THEME_ID

  const base = {
    initial: theme.color.icon.primary,
    pressed: theme.color.icon.accent,
    disabled: theme.color.icon.secondary,
  }

  const circleS = {
    initial: theme.color.icon.primary,
    pressed: theme.color.icon.contrast,
    disabled: theme.color.icon.secondary,
  }

  const circleM = {
    initial: theme.color.icon.contrast,
    pressed: isLight ? theme.color.icon.contrast : theme.color.icon.accent,
    disabled: isLight ? theme.color.icon.secondary : theme.color.icon.disabled,
  }

  const circleL = {
    initial: theme.color.icon.contrast,
    pressed: isLight ? theme.color.icon.contrast : theme.color.icon.accent,
    disabled: isLight ? theme.color.icon.secondary : theme.color.icon.disabled,
  }

  return {
    base,
    circleS,
    circleM,
    circleL,
  }
}

const createCircle = (
  size: number,
  bg: {
    initial: string
    pressed: string
    disabled: string
  },
) => {
  return StyleSheet.create({
    initial: {
      width: moderateScale(size),
      height: moderateScale(size),
      borderRadius: APP_BORDER_RADIUS.full,
      backgroundColor: bg.initial,
    },
    pressed: {
      width: moderateScale(size),
      height: moderateScale(size),
      borderRadius: APP_BORDER_RADIUS.full,
      backgroundColor: bg.pressed,
    },
    disabled: {
      width: moderateScale(size),
      height: moderateScale(size),
      borderRadius: APP_BORDER_RADIUS.full,
      backgroundColor: bg.disabled,
    },
  })
}

const getCircleStyles = (theme: AppTheme) => {
  const base = { initial: {}, pressed: {}, disabled: {} }

  const circleS = createCircle(30, theme.color.control.icon)
  const circleM = createCircle(38, theme.color.control.iconAccent)
  const circleL = createCircle(56, theme.color.control.iconAccent)

  return {
    base,
    circleS,
    circleM,
    circleL,
  }
}
