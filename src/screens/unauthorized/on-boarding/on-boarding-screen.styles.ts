import { StyleSheet } from 'react-native'
import { moderateScale, verticalScale } from '@shared/libs/styles'

export const getStyles = () => {
  return StyleSheet.create({
    root: {
      paddingHorizontal: moderateScale(24),
      paddingVertical: verticalScale(16),
      justifyContent: 'space-between',
    },
    shareLabel: {
      alignSelf: 'flex-start',
      marginLeft: moderateScale(20),
    },
    label: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: verticalScale(36),
    },
    signInContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'flex-start',
      gap: moderateScale(8),
      marginBottom: verticalScale(24),
    },
  })
}
