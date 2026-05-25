import { StyleSheet } from 'react-native'
import { APP_LIGHT_THEME_ID, AppTheme } from '@shared/libs/theme'
import {
  APP_BORDER_RADIUS,
  moderateScale,
  verticalScale,
} from '@shared/libs/styles'

type StyleProps = {
  theme: AppTheme
}

export const getStyles = ({ theme }: StyleProps) => {
  const isLight = theme.id === APP_LIGHT_THEME_ID

  return StyleSheet.create({
    root: {
      alignItems: 'center',
      justifyContent: 'center',
      height: verticalScale(164),
      width: '100%',
      backgroundColor: isLight
        ? theme.color.background.secondary
        : theme.color.background.tertiary,
      borderRadius: APP_BORDER_RADIUS.medium,
      borderWidth: 2,
      borderStyle: 'dashed',
      borderColor: theme.color.stroke.default,
      overflow: 'hidden',
    },
    textContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: moderateScale(8),
    },
    image: {
      width: '100%',
      height: '100%',
    },
  })
}
