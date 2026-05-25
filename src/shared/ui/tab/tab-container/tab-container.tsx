import { ReactNode, useState } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import { getStyles } from './tab-container.styles'

type TabContainerProps<T extends string> = {
  items: T[]
  value?: T
  onChange?: (val: T) => void
  renderItem: (
    item: T,
    state: {
      active: boolean
      onPress: () => void
    },
  ) => ReactNode
  style?: StyleProp<ViewStyle>
}

export function TabContainer<T extends string>({
  items,
  value,
  onChange,
  renderItem,
  style,
}: TabContainerProps<T>) {
  const [activeItem, setActiveItem] = useState(value ?? items[0])

  const { rootStyles } = getStyles()

  const isItemActive = (item: T) => {
    return item === activeItem
  }

  const handleChange = (item: T) => {
    setActiveItem(item)
    onChange?.(item)
  }

  return (
    <View style={[rootStyles, style]}>
      {items.map((i) =>
        renderItem(i, {
          active: isItemActive(i),
          onPress: () => handleChange(i),
        }),
      )}
    </View>
  )
}
