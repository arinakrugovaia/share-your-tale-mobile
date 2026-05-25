import { AppTheme } from '@shared/libs/theme'
import { StyleSheet } from 'react-native'
import { moderateScale, verticalScale } from '@shared/libs/styles'

type StyleProps = {
  theme: AppTheme
}

export const getStyles = ({ theme }: StyleProps) => {
  return StyleSheet.create({
    deleteContainer: {
      width: moderateScale(80),
      backgroundColor: theme.color.control.negativeUniversal,
      gap: verticalScale(4),
      justifyContent: 'center',
      alignItems: 'center',
    },
    deleteText: {
      color: theme.color.text.onColor,
    },
  })
}
