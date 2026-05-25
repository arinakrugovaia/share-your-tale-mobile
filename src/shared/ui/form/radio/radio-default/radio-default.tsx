import { Pressable, View } from 'react-native'
import { useAppTheme } from '@shared/libs/theme'
import { AppText } from '@shared/ui/text/app-text'
import { getStyles } from './radio-default.styles'

type RadioDefaultProps<T extends string> = {
  value: T
  selectedValue: T | undefined
  onChange: (val: T) => void
  label?: string
  disabled?: boolean
}

export function RadioDefault<T extends string>({
  value,
  selectedValue,
  onChange,
  label,
  disabled = false,
}: RadioDefaultProps<T>) {
  const { theme } = useAppTheme()

  const isSelected = value === selectedValue

  const { rootStyles, outerStyles, innerStyles } = getStyles({
    theme,
    isSelected,
  })

  const handlePress = () => {
    if (disabled) return
    onChange(value)
  }

  return (
    <Pressable
      style={rootStyles}
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="radio"
      accessibilityState={{ selected: isSelected, disabled }}
    >
      <View style={outerStyles}>
        {isSelected && <View style={innerStyles} />}
      </View>

      {label && (
        <AppText
          text={label}
          variant="p5Regular16_22"
          color={theme.color.text.primary}
        />
      )}
    </Pressable>
  )
}
