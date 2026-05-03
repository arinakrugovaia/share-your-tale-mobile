import { useEffect } from 'react'
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated'
import { LoaderIcon } from '@shared/assets/icons'
import { getStyles } from './loader.styles'

export type LoaderSizeType = 'small' | 'medium' | 'large'

type LoaderProps = {
  size?: LoaderSizeType
  color: string
  backgroundColor: string
}

export function Loader({
  size = 'medium',
  color,
  backgroundColor,
}: LoaderProps) {
  const { height, width } = getStyles({ size })

  const rotation = useSharedValue(0)

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, {
        duration: 1000,
        easing: Easing.linear,
      }),
      -1,
    )
  }, [])

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }))

  return (
    <Animated.View style={animatedStyle}>
      <LoaderIcon
        width={width}
        height={height}
        color={color}
        bgColor={backgroundColor}
      />
    </Animated.View>
  )
}
