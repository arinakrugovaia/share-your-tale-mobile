import { ReactNode } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'

type RadioGroupProps<T extends string> = {
  items: T[]
  value: T | undefined
  onChange: (val: T) => void
  renderItem: (
    item: T,
    props: {
      checked: boolean
      onChange: (val: T) => void
    },
  ) => ReactNode
  style?: StyleProp<ViewStyle>
}

export function RadioGroup<T extends string>({
  items,
  value,
  onChange,
  renderItem,
  style,
}: RadioGroupProps<T>) {
  const handleChange = (item: T) => {
    if (item !== value) {
      onChange(item)
    }
  }

  return (
    <View style={style}>
      {items.map((item) =>
        renderItem(item, {
          checked: item === value,
          onChange: handleChange,
        }),
      )}
    </View>
  )
}
