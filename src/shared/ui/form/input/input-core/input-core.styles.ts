import { APP_SPACING } from '@shared/libs/theme'
import { StyleSheet } from 'react-native'

export const getStyles = () => {
  return {
    input: { flex: 1 },
    rightSlotStyles: slotStyles.rightSlot,
    leftSlotStyles: slotStyles.leftSlot,
  }
}

const slotStyles = StyleSheet.create({
  leftSlot: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: 40,
    paddingRight: APP_SPACING[12],
  },

  rightSlot: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: 40,
    paddingLeft: APP_SPACING[12],
  },
})
