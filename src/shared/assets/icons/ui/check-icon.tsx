import Svg, { Path, SvgProps } from 'react-native-svg'
import * as React from 'react'

export const CheckIcon = (props: SvgProps) => (
  <Svg width={24} height={24} fill="none" viewBox="0 0 24 24" {...props}>
    <Path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m3 13.5 6.75 6.75L21 4.5"
    />
  </Svg>
)
