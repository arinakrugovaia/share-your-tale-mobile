import { StyleSheet } from 'react-native'
import { moderateScale, verticalScale } from '@shared/libs/styles'

export const getStyles = () => {
  return StyleSheet.create({
    root: {
      flex: 1,
      justifyContent: 'space-between',
    },
    fields: {
      gap: moderateScale(16),
    },
    registerContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'flex-start',
      gap: moderateScale(8),
      marginBottom: verticalScale(24),
    },
  })
}
