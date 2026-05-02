import * as React from 'react'
import Svg, { Circle, Path, SvgProps } from 'react-native-svg'

type LoaderIconProps = {
  color?: string
  bgColor?: string
} & SvgProps

export const LoaderIcon = ({
  color = '#fff',
  bgColor = '#000',
  ...props
}: LoaderIconProps) => (
  <Svg width={24} height={24} fill="none" viewBox="0 0 24 24" {...props}>
    <Circle
      cx={12}
      cy={12}
      r={9}
      stroke={bgColor}
      strokeWidth={2}
      opacity={0.5}
    />
    <Path stroke={color} strokeWidth={2} d="M12 21a9 9 0 0 1-9-9" />
  </Svg>
)
