import { StyleSheet } from 'react-native'
import { moderateScale, verticalScale } from '@shared/libs/styles'

type StyleProps = {
  bottomTabHeight: number
}

export const getStyles = ({ bottomTabHeight }: StyleProps) => {
  return StyleSheet.create({
    tabs: {
      paddingHorizontal: moderateScale(16),
      paddingVertical: verticalScale(20),
    },
    postsStyles: {
      paddingTop: moderateScale(20),
      paddingBottom: moderateScale(bottomTabHeight),
    },
  })
}
