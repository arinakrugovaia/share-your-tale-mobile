import { StyleSheet } from 'react-native'
import { moderateScale } from '@shared/libs/styles'
import { EdgeInsets } from 'react-native-safe-area-context'

type StyleProps = {
  insets: EdgeInsets
}

export const getStyles = ({ insets }: StyleProps) => {
  return StyleSheet.create({
    root: {
      gap: moderateScale(32),
      marginBottom: insets.bottom,
    },
    fieldGroup: {
      gap: moderateScale(16),
    },
    radioGroup: {
      gap: moderateScale(16),
    },
  })
}
