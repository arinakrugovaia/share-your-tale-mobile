import { AppTheme } from '@shared/libs/theme'
import { StyleSheet } from 'react-native'
import { EdgeInsets } from 'react-native-safe-area-context'
import { moderateScale, verticalScale } from '@shared/libs/styles'

type StyleProps = {
  theme: AppTheme
  insets: EdgeInsets
}

export const getStyles = ({ theme, insets }: StyleProps) => {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: theme.color.background.primary,
      paddingHorizontal: moderateScale(32),
      paddingTop: insets.top + verticalScale(32),
      paddingBottom: insets.bottom + verticalScale(8),
    },
    avatarContainer: {
      alignItems: 'flex-start',
      gap: moderateScale(12),
    },
    navContainer: {
      alignItems: 'flex-start',
      gap: moderateScale(32),
      paddingTop: verticalScale(60),
      marginBottom: 'auto',
    },
    themeButton: {
      alignItems: 'flex-start',
    },
  })
}
