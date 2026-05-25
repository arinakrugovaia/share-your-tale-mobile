import { AppTheme } from '@shared/libs/theme'
import { StyleSheet } from 'react-native'
import { moderateScale, verticalScale } from '@shared/libs/styles'

type StyleProps = {
  theme: AppTheme
  bottomOffset?: number
}

export const getStyles = ({ theme, bottomOffset = 0 }: StyleProps) => {
  return StyleSheet.create({
    root: {
      position: 'absolute',
      right: moderateScale(16),
      bottom: bottomOffset + verticalScale(32),
    },
  })
}
