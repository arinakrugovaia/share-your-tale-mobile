import { useEffect, useState } from 'react'
import { Platform, View } from 'react-native'
import BootSplash from 'react-native-bootsplash'
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated'
import { runOnJS } from 'react-native-worklets'
import { useTranslation } from 'react-i18next'
import { BACKGROUND_IMAGES } from '@shared/assets/images'
import { BaseLayout } from '@shared/ui/layout/base-layout'
import { SafeAreaLayout } from '@shared/ui/layout/safe-area-layout'
import { TiltedLabelText } from '@shared/ui/text/tilted-label-text'
import { getStyles } from './animated-bootstrap.styles'

type SplashPhase = 'loader' | 'branding'

type AnimatedBootstrapProps = {
  onAnimationEnd: () => void
}

export function AnimatedBootstrap({ onAnimationEnd }: AnimatedBootstrapProps) {
  const [phase, setPhase] = useState<SplashPhase>(
    Platform.OS === 'android' ? 'loader' : 'branding',
  )

  const { t } = useTranslation()
  const { root, label, shareLabel, loaderRoot, loader, contentContainer } =
    getStyles()

  const rotation = useSharedValue(0)
  const opacity = useSharedValue(1)

  useEffect(() => {
    BootSplash.hide({ fade: true })
  }, [])

  useEffect(() => {
    if (phase === 'loader') {
      rotation.value = withRepeat(
        withTiming(90, {
          duration: 1800,
          easing: Easing.linear,
        }),
        -1,
      )

      const timer = setTimeout(() => {
        setPhase('branding')
      }, 1800)

      return () => clearTimeout(timer)
    }

    if (phase === 'branding') {
      const timer = setTimeout(() => {
        opacity.value = withTiming(
          0,
          {
            duration: 500,
            easing: Easing.out(Easing.ease),
          },
          (finished) => {
            if (finished) {
              runOnJS(onAnimationEnd)()
            }
          },
        )
      }, 1800)

      return () => clearTimeout(timer)
    }
  }, [onAnimationEnd, phase, rotation, opacity])

  const animatedLoaderStyle = useAnimatedStyle(() => ({
    transform: [
      {
        rotate: `${rotation.value}deg`,
      },
    ],
  }))

  const animatedRoot = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }))

  if (phase === 'loader') {
    return (
      <View style={loaderRoot}>
        <Animated.Image
          source={require('@shared/assets/images/logo/logo.png')}
          style={[loader, animatedLoaderStyle]}
          resizeMode="contain"
        />
      </View>
    )
  }

  return (
    <Animated.View style={[root, animatedRoot]}>
      <BaseLayout backgroundImage={BACKGROUND_IMAGES.onBoarding}>
        <SafeAreaLayout
          edges={['top', 'bottom']}
          containerStyle={contentContainer}
        >
          <View style={label}>
            <TiltedLabelText
              style={shareLabel}
              text={t('share')}
              angle="small"
            />
            <TiltedLabelText text={t('yourTale')} angle="large" />
          </View>
        </SafeAreaLayout>
      </BaseLayout>
    </Animated.View>
  )
}
