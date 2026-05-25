import { AppTheme } from '@shared/libs/theme'
import { StyleSheet } from 'react-native'
import {
  APP_BORDER_RADIUS,
  moderateScale,
  verticalScale,
} from '@shared/libs/styles'

type StyleProps = {
  theme: AppTheme
}

export const getStyles = ({ theme }: StyleProps) => {
  return StyleSheet.create({
    container: {
      gap: moderateScale(8),
    },
    datePicker: {
      alignSelf: 'center',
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
