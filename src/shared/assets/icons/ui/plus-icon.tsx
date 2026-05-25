import Svg, { Path, SvgProps } from 'react-native-svg'
import * as React from 'react'

export const PlusIcon = (props: SvgProps) => (
  <Svg width={24} height={24} fill="none" viewBox="0 0 24 24" {...props}>
    <Path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M12 3v18m9-9H3"
    />
  </Svg>
)
