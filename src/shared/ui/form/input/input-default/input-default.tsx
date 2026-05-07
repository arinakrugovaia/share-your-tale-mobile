import { ReactNode } from 'react'
import { TextInputProps } from 'react-native'
import { useInput } from '../model/use-input'
import { useAppTheme } from '@shared/libs/theme'
import { InputCore } from '@shared/ui/form/input/input-core'
import { AppText } from '@shared/ui/text/app-text'
import { getStyles } from './input-default.styles'

export type InputDefaultProps = {
  value: string
  onChangeText: (text: string) => void
  label?: string
  helperText?: string
  error?: boolean
  success?: boolean
  disabled?: boolean
  rightSlot?: (color: string) => ReactNode
  leftSlot?: (color: string) => ReactNode
} & TextInputProps

export function InputDefault({
  value,
  onChangeText,
  label,
  helperText,
  error = false,
  success = false,
  disabled = false,
  rightSlot,
  leftSlot,
  ...inputProps
}: InputDefaultProps) {
  const { theme } = useAppTheme()

  const input = useInput({
    value,
    onChangeText,
    error,
    success,
    disabled,
  })

  const { containerStyles, inputStyles, textStyles, labelStyles, iconColor } =
    getStyles({
      theme,
      state: input.state,
    })

  return (
    <InputCore
      {...inputProps}
      label={
        label && (
          <AppText style={labelStyles} text={label} variant="h5Semibold14_20" />
        )
      }
      helperText={
        helperText && (
          <AppText
            style={textStyles}
            text={helperText}
            variant="p6Regular14_20"
          />
        )
      }
      value={input.value}
      onChangeText={input.onChangeText}
      onFocus={input.onFocus}
      onBlur={input.onBlur}
      state={input.state}
      containerStyle={containerStyles}
      inputStyle={inputStyles}
      leftSlot={leftSlot?.(iconColor)}
      rightSlot={rightSlot?.(iconColor)}
      editable={!disabled}
    />
  )
}
