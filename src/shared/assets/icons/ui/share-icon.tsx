import Svg, { Path, SvgProps } from 'react-native-svg'
import * as React from 'react'

export const ShareIcon = (props: SvgProps) => (
  <Svg width={24} height={24} fill="none" viewBox="0 0 24 24" {...props}>
    <Path
      fillRule="evenodd"
      d="M13.125 3.75a2.5 2.5 0 1 1 .688 1.722L6.795 9.37a2.503 2.503 0 0 1 0 1.258l7.018 3.9a2.5 2.5 0 1 1-.607 1.092l-7.019-3.9a2.5 2.5 0 1 1 0-3.444l7.018-3.898a2.502 2.502 0 0 1-.08-.629Z"
      clipRule="evenodd"
    />
  </Svg>
)
