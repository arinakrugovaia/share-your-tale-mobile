import { StyleSheet } from 'react-native'
import { moderateScale, verticalScale } from '@shared/libs/styles'
import { AppTheme } from '@shared/libs/theme'

type StyleProps = {
  theme: AppTheme
}

export const getStyles = ({ theme }: StyleProps) => {
  return StyleSheet.create({
    root: {
      gap: moderateScale(12),
      paddingHorizontal: moderateScale(20),
      paddingTop: verticalScale(24),
      paddingBottom: verticalScale(32),
      marginBottom: verticalScale(4),
      backgroundColor: theme.color.background.secondary,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    footer: {
      paddingTop: verticalScale(8),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
  })
}
