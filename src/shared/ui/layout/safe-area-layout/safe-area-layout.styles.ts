import { StyleSheet } from 'react-native'
import { moderateScale, verticalScale } from '@shared/libs/styles'

type StyleProps = {
  paddingHorizontal?: number
  paddingVertical?: number
  maxWidth?: number
}

export const getStyles = ({
  paddingHorizontal,
  paddingVertical,
  maxWidth,
}: StyleProps) => {
  return StyleSheet.create({
    safeArea: {
      flex: 1,
    },
    container: {
      flex: 1,
      paddingHorizontal: paddingHorizontal
        ? moderateScale(paddingHorizontal)
        : 0,
      paddingVertical: paddingVertical ? verticalScale(paddingVertical) : 0,
      width: '100%',
      maxWidth: maxWidth ?? undefined,
      alignSelf: maxWidth ? 'center' : 'stretch',
    },
  })
}
