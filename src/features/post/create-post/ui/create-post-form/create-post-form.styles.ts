import { StyleSheet } from 'react-native'
import { moderateScale, verticalScale } from '@shared/libs/styles'

export const getStyles = () => {
  return StyleSheet.create({
    root: {
      flex: 1,
      paddingTop: verticalScale(28),
      gap: moderateScale(24),
    },
    fields: {
      gap: moderateScale(20),
      marginBottom: verticalScale(24),
    },
  })
}
