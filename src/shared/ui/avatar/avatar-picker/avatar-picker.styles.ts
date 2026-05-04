import { StyleSheet } from 'react-native'
import { APP_BORDER_RADIUS, AppTheme } from '@shared/libs/theme'

type StyleProps = {
  theme: AppTheme
}

export const getStyles = ({ theme }: StyleProps) => {
  return StyleSheet.create({
    rootStyles: {
      position: 'relative',
    },
    wrapperStyles: {
      position: 'absolute',
      right: 0,
      bottom: 0,
      width: 38,
      height: 38,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: APP_BORDER_RADIUS.full,
      backgroundColor: theme.color.control.iconAccent.initial,
    },
    iconStyles: {
      color: theme.color.icon.contrast,
      width: 22,
      height: 22,
    },
  })
}
