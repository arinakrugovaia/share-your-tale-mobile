import { StyleSheet } from 'react-native'
import { EdgeInsets } from 'react-native-safe-area-context'
import { APP_SPACING } from '@shared/libs/theme'

type StyleProps = {
  backgroundColor?: string
  withHorizontalPadding?: boolean
  insets: EdgeInsets
}

export const getStyles = ({
  backgroundColor,
  withHorizontalPadding,
  insets,
}: StyleProps) => {
  return StyleSheet.create({
    root: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: APP_SPACING[4],
      minHeight: 100,
      paddingTop: insets.top + APP_SPACING[16],
      paddingBottom: APP_SPACING[16],
      paddingHorizontal: withHorizontalPadding ? APP_SPACING[16] : 0,
      backgroundColor: backgroundColor ?? 'transparent',
    },
    leftStyles: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    middleStyles: {
      position: 'absolute',
      left: 80,
      right: 80,
      paddingTop: insets.top,
      alignItems: 'center',
      justifyContent: 'center',
    },
    rightStyles: {
      flexDirection: 'row',
      alignItems: 'center',
    },
  })
}
