import { StyleProp, View, ViewStyle } from 'react-native'
import { useAppTheme } from '@shared/libs/theme'
import { Loader } from '@shared/ui/loader'
import { getStyles } from './loading-view.styles'

type LoadingViewProps = {
  style?: StyleProp<ViewStyle>
}

export function LoadingView({ style }: LoadingViewProps) {
  const { theme } = useAppTheme()
  const { root, loader } = getStyles({ theme })

  return (
    <View style={[root, style]}>
      <Loader
        color={loader.color}
        backgroundColor={loader.backgroundColor}
        size="large"
      />
    </View>
  )
}
