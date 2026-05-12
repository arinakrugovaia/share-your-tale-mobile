import { ReactNode } from 'react'
import { Edge, SafeAreaView } from 'react-native-safe-area-context'
import { StyleProp, View, ViewStyle } from 'react-native'
import { getStyles } from './safe-area-layout.styles'

type SafeAreaLayoutProps = {
  children: ReactNode
  edges?: Edge[]
  paddingHorizontal?: number
  paddingVertical?: number
  containerStyle?: StyleProp<ViewStyle>
  maxWidth?: number
}

export function SafeAreaLayout({
  children,
  edges = ['top', 'left', 'right'],
  paddingHorizontal,
  paddingVertical,
  containerStyle,
  maxWidth,
}: SafeAreaLayoutProps) {
  const { safeArea, container } = getStyles({
    maxWidth,
    paddingVertical,
    paddingHorizontal,
  })

  return (
    <SafeAreaView style={safeArea} edges={edges}>
      <View style={[container, containerStyle]}>{children}</View>
    </SafeAreaView>
  )
}
