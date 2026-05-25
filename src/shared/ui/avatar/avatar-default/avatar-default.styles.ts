import { StyleSheet } from 'react-native'
import { AppTheme } from '@shared/libs/theme'
import { APP_BORDER_RADIUS, moderateScale } from '@shared/libs/styles'
import { AvatarDefaultSize } from './avatar-default'

type StyleProps = {
  theme: AppTheme
  size: AvatarDefaultSize
}

export const getStyles = ({ theme, size }: StyleProps) => {
  const currentSize = sizeMap[size]

  return StyleSheet.create({
    rootStyles: {
      width: moderateScale(currentSize.container),
      height: moderateScale(currentSize.container),
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
      borderRadius: APP_BORDER_RADIUS.full,
    },
    imageStyles: {
      width: '100%',
      height: '100%',
      backgroundColor: theme.color.background.tertiary,
    },
    fallbackRoot: {
      width: moderateScale(currentSize.container),
      height: moderateScale(currentSize.container),
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.color.surface.default,
    },
    fallbackIcon: {
      width: moderateScale(currentSize.icon),
      height: moderateScale(currentSize.icon),
      color: theme.color.surface.secondary,
    },
  })
}

const sizeMap = {
  xSmall: {
    container: 24,
    icon: 16,
  },
  small: {
    container: 40,
    icon: 24,
  },
  medium: {
    container: 80,
    icon: 46,
  },
  large: {
    container: 160,
    icon: 92,
  },
}
