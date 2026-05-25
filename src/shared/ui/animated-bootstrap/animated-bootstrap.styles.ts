import { StyleSheet } from 'react-native'
import { moderateScale, verticalScale } from '@shared/libs/styles'
import absoluteFill = StyleSheet.absoluteFill

export const getStyles = () => {
  return StyleSheet.create({
    root: {
      ...absoluteFill,
      zIndex: 999,
    },
    contentContainer: {
      paddingHorizontal: moderateScale(24),
      paddingVertical: verticalScale(16),
    },
    loaderRoot: {
      ...absoluteFill,
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#FFFFFF',
      zIndex: 999,
    },
    loader: {
      width: 180,
      height: 180,
    },
    shareLabel: {
      alignSelf: 'flex-start',
      marginLeft: moderateScale(20),
    },
    label: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: verticalScale(36),
    },
  })
}
