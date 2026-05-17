import { AppTheme } from '@shared/libs/theme'
import { DimensionValue, StyleSheet } from 'react-native'

type StyleProps = {
  theme: AppTheme
  width: DimensionValue
  height: DimensionValue
  borderRadius?: number
}

export const getStyles = ({
  theme,
  width,
  height,
  borderRadius,
}: StyleProps) => {
  return StyleSheet.create({
    root: {
      width,
      height,
      overflow: 'hidden',
      backgroundColor: theme.color.background.tertiary,
      borderRadius,
    },
    shimmerContainer: {
      width: '100%',
      height: '100%',
      position: 'absolute',
    },
    shimmer: {
      width: 120,
      height: '100%',
    },
  })
}
