import { Pressable, View } from 'react-native'
import { AppText } from '@shared/ui/text/app-text'
import { CheckIcon } from '@shared/assets/icons'
import { useAppTheme } from '@shared/libs/theme'
import { getStyles } from './checkbox-default.styles'

type CheckboxCoreProps = {
  value: boolean
  onCheck: (val: boolean) => void
  label?: string
}

export function CheckboxDefault({ value, label, onCheck }: CheckboxCoreProps) {
  const { theme } = useAppTheme()
  const { rootStyles, checkboxStyles } = getStyles({ theme, isChecked: value })

  return (
    <Pressable
      style={rootStyles}
      onPress={() => onCheck(!value)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: value }}
    >
      <View style={checkboxStyles}>
        {value && (
          <CheckIcon
            width={14}
            height={14}
            stroke={theme.color.icon.positive}
          />
        )}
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
