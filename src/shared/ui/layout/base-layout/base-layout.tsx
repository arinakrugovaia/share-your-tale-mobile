import { ReactNode } from 'react'
import {
  ImageSourcePropType,
  View,
  ImageBackground,
  StyleProp,
  ViewStyle,
} from 'react-native'
import { useAppTheme } from '@shared/libs/theme'
import { getStyles } from './base-layout.styles'

type BaseLayoutProps = {
  children: ReactNode
  backgroundImage?: ImageSourcePropType
  header?: ReactNode
  overlay?: ReactNode
  style?: StyleProp<ViewStyle>
}

export function BaseLayout({
  children,
  backgroundImage,
  header,
  overlay,
  style,
}: BaseLayoutProps) {
  const { theme } = useAppTheme()
  const { root, overlayStyles } = getStyles({ theme })

  if (backgroundImage)
    return (
      <ImageBackground source={backgroundImage} style={[root, style]}>
        {header}
        {children}
        {overlay && <View style={overlayStyles}>{overlay}</View>}
      </ImageBackground>
    )

  return (
    <View style={[root, style]}>
      {header}
      {children}
      {overlay && <View style={overlayStyles}>{overlay}</View>}
    </View>
  )
}
