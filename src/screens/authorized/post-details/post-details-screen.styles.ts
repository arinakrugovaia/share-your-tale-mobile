import { StyleSheet } from 'react-native'
import { moderateScale } from '@shared/libs/styles'

export const getStyles = () => {
  return StyleSheet.create({
    container: {
      paddingHorizontal: moderateScale(20),
    },
  })
}
