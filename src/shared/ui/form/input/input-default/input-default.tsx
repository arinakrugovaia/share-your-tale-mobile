import { forwardRef, ReactNode } from 'react'
import { TextInput, TextInputProps } from 'react-native'
import { useInput } from '../model/use-input'
import { useAppTheme } from '@shared/libs/theme'
import { InputCore } from '@shared/ui/form/input/input-core'
import { AppText } from '@shared/ui/text/app-text'
import { getStyles } from './input-default.styles'

export type InputDefaultProps = {
  value: string | null | undefined
  onChangeText?: (text: string) => void
  label?: string
  helperText?: string
  error?: boolean
  success?: boolean
  editable?: boolean
  disabled?: boolean
  rightSlot?: (color: string) => ReactNode
  leftSlot?: (color: string) => ReactNode
} & TextInputProps

export const InputDefault = forwardRef<TextInput, InputDefaultProps>(
  (
    {
      value,
      onChangeText,
      label,
      helperText,
      error = false,
      success = false,
      disabled = false,
      editable = true,
      rightSlot,
      leftSlot,
      ...inputProps
    },
    ref,
  ) => {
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
        ref={ref}
        textContentType="oneTimeCode"
        label={
          label && (
            <AppText
              style={labelStyles}
              text={label}
              variant="h5Semibold14_20"
            />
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
        onFocus={(e) => {
          input.onFocus()
          inputProps.onFocus?.(e)
        }}
        onBlur={(e) => {
          input.onBlur()
          inputProps.onBlur?.(e)
        }}
        state={input.state}
        containerStyle={containerStyles}
        inputStyle={inputStyles}
        leftSlot={leftSlot?.(iconColor)}
        rightSlot={rightSlot?.(iconColor)}
        editable={editable && !disabled}
        placeholderTextColor={theme.color.text.secondary}
      />
    )
  },
)

InputDefault.displayName = 'InputDefault'
