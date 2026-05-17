import { useEffect } from 'react'
import { DimensionValue, StyleProp, ViewStyle } from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated'
import { LinearGradient } from 'expo-linear-gradient'
import { useAppTheme } from '@shared/libs/theme'
import { getStyles } from './skeleton.styles'

type SkeletonProps = {
  width?: DimensionValue
  height: DimensionValue
  borderRadius?: number
  style?: StyleProp<ViewStyle>
}

export function Skeleton({
  width = '100%',
  height,
  borderRadius,
  style,
}: SkeletonProps) {
  const { theme } = useAppTheme()
  const { root, shimmerContainer, shimmer } = getStyles({
    theme,
    width,
    height,
    borderRadius,
  })

  const translateX = useSharedValue(-200)

  useEffect(() => {
    translateX.value = withRepeat(
      withTiming(400, {
        duration: 1200,
      }),
      -1,
    )
  }, [])

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }))

  return (
    <Animated.View style={[root, style]}>
      <Animated.View style={[shimmerContainer, animatedStyle]}>
        <LinearGradient
          colors={[
            'rgba(255,255,255,0.05)',
            'rgba(255,255,255,0.25)',
            'rgba(255,255,255,0.05)',
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={shimmer}
        />
      </Animated.View>
    </Animated.View>
  )
}
