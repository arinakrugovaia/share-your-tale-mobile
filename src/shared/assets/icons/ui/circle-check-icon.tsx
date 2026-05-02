import Svg, { Path, SvgProps } from 'react-native-svg'
import * as React from 'react'

export const CircleCheckIcon = (props: SvgProps) => (
  <Svg width={24} height={24} fill="none" viewBox="0 0 24 24" {...props}>
    <Path
      stroke="#B8DE64"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.1}
      d="M6.5 9.313 8.188 11 11 7.062m4.5 1.688a6.75 6.75 0 1 1-13.5 0 6.75 6.75 0 0 1 13.5 0Z"
    />
  </Svg>
)
