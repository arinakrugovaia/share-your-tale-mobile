import { StyleSheet } from 'react-native'
import { moderateScale, verticalScale } from '@shared/libs/styles'

export const getStyles = () => {
  return StyleSheet.create({
    root: {
      justifyContent: 'center',
      paddingHorizontal: moderateScale(24),
      paddingVertical: verticalScale(16),
    },
    content: {
      gap: moderateScale(24),
      marginBottom: verticalScale(48),
    },
    text: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: moderateScale(8),
      marginBottom: verticalScale(24),
    },
  })
}
