import { APP_BORDER_RADIUS, AppTheme } from '@shared/libs/theme'
import { AvatarDefaultSize } from './avatar-default'
import { StyleSheet } from 'react-native'

type StyleProps = {
  theme: AppTheme
  size: AvatarDefaultSize
}

export const getStyles = ({ theme, size }: StyleProps) => {
  const currentSize = sizeMap[size]

  return StyleSheet.create({
    rootStyles: {
      width: currentSize.container,
      height: currentSize.container,
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
      borderRadius: APP_BORDER_RADIUS.full,
    },
    imageStyles: {
      width: '100%',
      height: '100%',
    },
    fallbackRoot: {
      width: currentSize.container,
      height: currentSize.container,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.color.background.secondary,
    },
    fallbackIcon: {
      width: currentSize.icon,
      height: currentSize.icon,
      color: theme.color.icon.initial,
    },
  })
}

const sizeMap = {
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
