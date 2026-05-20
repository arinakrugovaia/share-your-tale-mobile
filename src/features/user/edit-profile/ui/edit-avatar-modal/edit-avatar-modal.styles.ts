import { StyleSheet } from 'react-native'
import { EdgeInsets } from 'react-native-safe-area-context'
import { AppTheme } from '@shared/libs/theme'
import {
  APP_BORDER_RADIUS,
  moderateScale,
  verticalScale,
} from '@shared/libs/styles'

type StyleProps = {
  theme: AppTheme
  insets: EdgeInsets
}

export const getStyles = ({ theme, insets }: StyleProps) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'flex-end',
      gap: moderateScale(8),
      marginBottom: insets.bottom,
    },
    buttonWrapper: {
      paddingVertical: verticalScale(12),
    },
    block: {
      borderRadius: APP_BORDER_RADIUS.medium,
      backgroundColor: theme.color.background.primary,
    },
    line: {
      height: 1,
      width: '100%',
      backgroundColor: theme.color.stroke.disabled,
    },
  })
}
