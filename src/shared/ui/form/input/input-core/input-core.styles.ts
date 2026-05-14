import { StyleSheet } from 'react-native'
import { moderateScale } from '@shared/libs/styles'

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
    width: moderateScale(40),
    paddingRight: moderateScale(12),
  },

  rightSlot: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: moderateScale(40),
    paddingLeft: moderateScale(12),
  },
})
