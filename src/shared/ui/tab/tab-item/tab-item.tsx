import { Pressable, View } from 'react-native'
import { AppText } from '@shared/ui/text/app-text'
import { useAppTheme } from '@shared/libs/theme'
import { getStyles } from './tab-item.styles'

type TabItemProps = {
  label: string
  onPress: () => void
  active: boolean
}

export function TabItem({ label, active, onPress }: TabItemProps) {
  const { theme } = useAppTheme()
  const { rootStyles, textStyles } = getStyles({ theme, active })

  return (
    <Pressable style={rootStyles} onPress={onPress}>
      <View>
        <AppText style={textStyles} text={label} variant="p4Regular18_18" />
      </View>
    </Pressable>
  )
}
