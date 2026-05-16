import { HeaderCore } from '@shared/ui/header/header-core'
import { StyleProp, ViewStyle } from 'react-native'
import { ReactNode } from 'react'
import { AppText } from '@shared/ui/text/app-text'

type HeaderBackProps = {
  title: string
  onGoBack?: () => void
  rightComponent?: ReactNode
  style?: StyleProp<ViewStyle>
}

export function HeaderBack({
  title,
  onGoBack,
  rightComponent,
  style,
}: HeaderBackProps) {
  return (
    <HeaderCore
      style={style}
      showGoBack
      middleComponent={
        <AppText
          text={title}
          numberOfLines={1}
          ellipsizeMode="tail"
          variant="h4Semibold18_24"
        />
      }
      rightComponent={rightComponent}
      onGoBack={onGoBack}
    />
  )
}
