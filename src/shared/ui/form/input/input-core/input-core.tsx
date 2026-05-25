import {
  StyleProp,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native'
import { forwardRef, ReactNode } from 'react'
import { InputState } from '../model/types'
import { getStyles } from './input-core.styles'

export type InputCoreProps = {
  label?: ReactNode
  helperText?: ReactNode
  leftSlot?: ReactNode
  rightSlot?: ReactNode
  containerStyle?: StyleProp<ViewStyle>
  inputStyle?: StyleProp<TextStyle>
  state: InputState
} & TextInputProps

export const InputCore = forwardRef<TextInput, InputCoreProps>(
  (
    {
      label,
      helperText,
      leftSlot,
      rightSlot,
      containerStyle,
      inputStyle,
      state,
      ...inputProps
    },
    ref,
  ) => {
    const { leftSlotStyles, rightSlotStyles, input } = getStyles()

    return (
      <View>
        {label}

        <View style={containerStyle}>
          {leftSlot && <View style={leftSlotStyles}>{leftSlot}</View>}

          <TextInput ref={ref} {...inputProps} style={[input, inputStyle]} />

          {rightSlot && <View style={rightSlotStyles}>{rightSlot}</View>}
        </View>

        {helperText}
      </View>
    )
  },
)

InputCore.displayName = 'InputCore'
