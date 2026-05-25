import Svg, { Path, SvgProps } from 'react-native-svg'
import * as React from 'react'

export const CrossIcon = (props: SvgProps) => (
  <Svg width={24} height={24} fill="none" viewBox="0 0 24 24" {...props}>
    <Path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m4.5 19.5 15-15m-15 0 15 15"
    />
  </Svg>
)
