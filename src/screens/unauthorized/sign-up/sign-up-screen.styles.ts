import { StyleSheet } from 'react-native'
import { moderateScale, verticalScale } from '@shared/libs/styles'

export const getStyles = () => {
  return StyleSheet.create({
    root: {
      paddingHorizontal: moderateScale(24),
      paddingVertical: verticalScale(16),
    },
    header: {
      flex: 1,
      justifyContent: 'flex-end',
      gap: moderateScale(8),
      marginBottom: verticalScale(40),
    },
  })
}
