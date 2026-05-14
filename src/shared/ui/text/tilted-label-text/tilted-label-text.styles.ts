import { StyleSheet } from 'react-native'
import { AppTheme } from '@shared/libs/theme'
import {
  TiltedLabelTextAngle,
  TiltedLabelTextDirection,
} from './tilted-label-text'
import { moderateScale, verticalScale } from '@shared/libs/styles'

type StyleProps = {
  theme: AppTheme
  angle: TiltedLabelTextAngle
  direction: TiltedLabelTextDirection
}

export const getStyles = ({ theme, angle, direction }: StyleProps) => {
  const rotation = getRotation(angle, direction)

  return StyleSheet.create({
    root: {
      alignSelf: 'center',
      paddingVertical: verticalScale(12),
      paddingHorizontal: moderateScale(20),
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
