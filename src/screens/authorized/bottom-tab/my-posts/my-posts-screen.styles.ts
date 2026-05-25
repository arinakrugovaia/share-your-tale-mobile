import { StyleSheet } from 'react-native'
import { verticalScale } from '@shared/libs/styles'

type StyleProps = {
  bottomTabHeight: number
}

export const getStyles = ({ bottomTabHeight }: StyleProps) => {
  return StyleSheet.create({
    postsStyles: {
      flexGrow: 1,
      paddingTop: verticalScale(20),
      paddingBottom: verticalScale(bottomTabHeight),
    },
  })
}
