import { APP_SPACING, AppTheme } from '@shared/libs/theme'
import { StyleSheet } from 'react-native'
import { EdgeInsets } from 'react-native-safe-area-context'

type StyleProps = {
  theme: AppTheme
  insets: EdgeInsets
}

export const getStyles = ({ theme, insets }: StyleProps) => {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: theme.color.background.primary,
      paddingHorizontal: APP_SPACING[32],
      paddingTop: insets.top + APP_SPACING[32],
      paddingBottom: insets.bottom + APP_SPACING[8],
    },
    avatarContainer: {
      alignItems: 'flex-start',
      gap: APP_SPACING[12],
    },
    navContainer: {
      alignItems: 'flex-start',
      gap: APP_SPACING[32],
      paddingTop: APP_SPACING[60],
      marginBottom: 'auto',
    },
    themeButton: {
      alignItems: 'flex-start',
    },
  })
}
