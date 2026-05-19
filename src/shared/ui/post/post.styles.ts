import { StyleSheet } from 'react-native'
import {
  APP_BORDER_RADIUS,
  moderateScale,
  verticalScale,
} from '@shared/libs/styles'
import { AppTheme } from '@shared/libs/theme'

type StyleProps = {
  theme: AppTheme
  isCard: boolean
}

export const getStyles = ({ theme, isCard }: StyleProps) => {
  return StyleSheet.create({
    root: {
      gap: moderateScale(12),
      paddingHorizontal: isCard ? moderateScale(20) : 0,
      paddingTop: isCard ? verticalScale(24) : 0,
      paddingBottom: isCard ? verticalScale(32) : 0,
      marginBottom: verticalScale(4),
      backgroundColor: isCard
        ? theme.color.background.secondary
        : 'transparent',
    },
    image: {
      height: moderateScale(226),
      borderRadius: APP_BORDER_RADIUS.medium,
      overflow: 'hidden',
      marginBottom: verticalScale(8),
      backgroundColor: theme.color.background.tertiary,
    },
    text: {
      marginBottom: verticalScale(8),
      color: theme.color.text.primary,
    },
  })
}
