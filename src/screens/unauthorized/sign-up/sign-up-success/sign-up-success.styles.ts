import { StyleSheet } from 'react-native'
import { APP_SPACING } from '@shared/libs/theme'

export const getStyles = () => {
  return StyleSheet.create({
    root: {
      justifyContent: 'center',
      paddingHorizontal: APP_SPACING[24],
      paddingVertical: APP_SPACING[16],
    },
    content: {
      gap: APP_SPACING[24],
      marginBottom: APP_SPACING[48],
    },
    text: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: APP_SPACING[8],
      marginBottom: APP_SPACING[24],
    },
  })
}
