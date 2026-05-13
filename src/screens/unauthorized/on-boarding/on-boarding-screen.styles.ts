import { APP_SPACING } from '@shared/libs/theme'
import { StyleSheet } from 'react-native'

export const getStyles = () => {
  return StyleSheet.create({
    root: {
      paddingHorizontal: APP_SPACING[24],
      paddingVertical: APP_SPACING[16],
      justifyContent: 'space-between',
    },
    shareLabel: {
      alignSelf: 'flex-start',
      marginLeft: APP_SPACING[20],
    },
    label: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: APP_SPACING[36],
    },
    signInContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'flex-start',
      gap: APP_SPACING[8],
      marginBottom: APP_SPACING[24],
    },
  })
}
