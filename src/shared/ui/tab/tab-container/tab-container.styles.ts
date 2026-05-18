import { StyleSheet } from 'react-native'
import { APP_BORDER_RADIUS } from '@shared/libs/styles'

export const getStyles = () => {
  return StyleSheet.create({
    rootStyles: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: APP_BORDER_RADIUS.medium,
      overflow: 'hidden',
    },
  })
}
