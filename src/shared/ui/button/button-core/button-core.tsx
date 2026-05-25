import { ReactNode } from 'react'
import { Pressable, PressableProps, StyleProp, ViewStyle } from 'react-native'

type ButtonCoreProps = {
  children: ReactNode
  style?: StyleProp<ViewStyle>
} & PressableProps

export function ButtonCore({
  children,
  style,
  disabled,
  onPress,
  onPressIn,
  onPressOut,
  ...pressableProps
}: ButtonCoreProps) {
  return (
    <Pressable
      style={style}
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      disabled={disabled}
      {...pressableProps}
    >
      {children}
    </Pressable>
  )
}
