import { StyleProp, View, ViewStyle } from 'react-native'
import { AppText } from '@shared/ui/text/app-text'
import { useAppTheme } from '@shared/libs/theme'
import { getStyles } from './tilted-label-text.styles'

export type TiltedLabelTextAngle = 'small' | 'medium' | 'large'

export type TiltedLabelTextDirection = 'left' | 'right'

export type TiltedLabelTextProps = {
  text: string
  angle?: TiltedLabelTextAngle
  direction?: TiltedLabelTextDirection
  style?: StyleProp<ViewStyle>
}

export function TiltedLabelText({
  text,
  angle = 'medium',
  direction = 'left',
  style,
}: TiltedLabelTextProps) {
  const { theme } = useAppTheme()
  const { root, textStyles } = getStyles({ theme, angle, direction })

  return (
    <View style={[root, style]}>
      <AppText
        style={textStyles}
        text={text.toUpperCase()}
        variant="h1Regular55_60"
      />
    </View>
  )
}
