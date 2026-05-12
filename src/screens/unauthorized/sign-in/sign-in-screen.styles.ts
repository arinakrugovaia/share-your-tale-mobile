import { StyleSheet } from 'react-native'
import { APP_SPACING } from '@shared/libs/theme'

export const getStyles = () => {
  return StyleSheet.create({
    root: {
      paddingHorizontal: APP_SPACING[24],
      paddingVertical: APP_SPACING[16],
    },
    header: {
      flex: 1,
      justifyContent: 'flex-end',
      gap: APP_SPACING[8],
      marginBottom: APP_SPACING[40],
    },
  })
}
