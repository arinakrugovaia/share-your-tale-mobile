import { StyleSheet } from 'react-native'
import { moderateScale } from '@shared/libs/styles'

export const getStyles = () => {
  return StyleSheet.create({
    container: {
      flexGrow: 1,
      paddingHorizontal: moderateScale(16),
    },
  })
}
