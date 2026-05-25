import { StyleSheet } from 'react-native'
import { EdgeInsets } from 'react-native-safe-area-context'
import { moderateScale, verticalScale } from '@shared/libs/styles'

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
      gap: moderateScale(4),
      minHeight: moderateScale(100),
      paddingTop: insets.top + verticalScale(16),
      paddingBottom: verticalScale(16),
      paddingHorizontal: withHorizontalPadding ? moderateScale(16) : 0,
      backgroundColor: backgroundColor ?? 'transparent',
    },
    leftStyles: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    middleStyles: {
      position: 'absolute',
      left: moderateScale(80),
      right: moderateScale(80),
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
