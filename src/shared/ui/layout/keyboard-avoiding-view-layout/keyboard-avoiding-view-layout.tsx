import { ReactNode } from 'react'
import {
  KeyboardAvoidingView,
  KeyboardAvoidingViewProps,
  Platform,
  StyleProp,
  ViewStyle,
} from 'react-native'
import { getStyles } from './keyboard-avoiding-view-layout.styles'

type KeyboardAvoidingViewLayoutProps = {
  children: ReactNode
  behavior?: KeyboardAvoidingViewProps['behavior']
  keyboardVerticalOffset?: number
  style?: StyleProp<ViewStyle>
}

export function KeyboardAvoidingViewLayout({
  children,
  behavior = Platform.OS === 'ios' ? 'padding' : 'height',
  keyboardVerticalOffset,
  style,
}: KeyboardAvoidingViewLayoutProps) {
  const { root } = getStyles()

  return (
    <KeyboardAvoidingView
      style={[root, style]}
      behavior={behavior}
      keyboardVerticalOffset={keyboardVerticalOffset}
    >
      {children}
    </KeyboardAvoidingView>
  )
}
