import { StyleSheet } from 'react-native'
import { moderateScale } from '@shared/libs/styles'

export const getStyles = () => {
  return StyleSheet.create({
    root: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    user: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: moderateScale(8),
    },
    likes: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: moderateScale(4),
    },
    actions: {
      flexDirection: 'row',
      gap: moderateScale(16),
      alignItems: 'center',
    },
  })
}
