import { StyleSheet } from 'react-native'
import { APP_SPACING } from '@shared/libs/theme'

export const getStyles = () => {
  return StyleSheet.create({
    root: {
      flex: 1,
      justifyContent: 'space-between',
    },
    fields: {
      gap: APP_SPACING[16],
    },
    registerContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'flex-start',
      gap: APP_SPACING[8],
      marginBottom: APP_SPACING[24],
    },
  })
}
