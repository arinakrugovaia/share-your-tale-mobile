import { useState } from 'react'
import { InputState } from './types'

type UseInputProps = {
  value?: string
  disabled?: boolean
  error?: boolean
  success?: boolean
  onChangeText?: (text: string) => void
}

export const useInput = ({
  value,
  disabled,
  error,
  success,
  onChangeText,
}: UseInputProps) => {
  const [focused, setFocused] = useState(false)

  const getState = (): InputState => {
    if (disabled) return 'disabled'
    if (error) return 'error'
    if (success) return 'success'
    if (focused && value?.length) return 'typing'
    if (value) return 'filled'
    return 'initial'
  }

  return {
    value,
    focused,
    state: getState(),

    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    onChangeText,
  }
}
