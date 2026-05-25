import { useState } from 'react'

export type useButtonProps = {
  disabled?: boolean
  loading?: boolean
  onPress?: () => void
}

export const useButton = ({ disabled, loading, onPress }: useButtonProps) => {
  const [pressed, setPressed] = useState(false)

  return {
    pressed,
    loading,
    disabled,

    onPress,
    onPressIn: () => setPressed(true),
    onPressOut: () => setPressed(false),
  }
}
