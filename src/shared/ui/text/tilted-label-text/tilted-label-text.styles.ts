import { StyleSheet } from 'react-native'
import { APP_SPACING, AppTheme } from '@shared/libs/theme'
import {
  TiltedLabelTextAngle,
  TiltedLabelTextDirection,
} from './tilted-label-text'

type StyleProps = {
  theme: AppTheme
  angle: TiltedLabelTextAngle
  direction: TiltedLabelTextDirection
}

export const getStyles = ({ theme, angle, direction }: StyleProps) => {
  const rotation = getRotation(angle, direction)

  return StyleSheet.create({
    root: {
      alignSelf: 'flex-start',
      paddingVertical: APP_SPACING[12],
      paddingHorizontal: APP_SPACING[20],
      backgroundColor: theme.color.surface.accent,
      transform: [
        {
          rotate: rotation,
        },
      ],
    },
    textStyles: {
      color: theme.color.text.contrast,
    },
  })
}

const ANGLES: Record<TiltedLabelTextAngle, number> = {
  small: 4,
  medium: 8,
  large: 12,
}

const getRotation = (
  angle: TiltedLabelTextAngle,
  direction: TiltedLabelTextDirection,
) => {
  const value = ANGLES[angle]

  return direction === 'left' ? `-${value}deg` : `${value}deg`
}
