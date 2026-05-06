import { StyleProp, TouchableOpacity, View, ViewStyle } from 'react-native'
import { ReactNode } from 'react'
import { useNavigation } from '@react-navigation/native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { TypographyVariantType } from '@shared/libs/typography'
import { useAppTheme } from '@shared/libs/theme/hooks'
import { AppText } from '@shared/ui/text/app-text'
import { ArrowLeftIcon } from '@shared/assets/icons'
import { getStyles } from './header-core.styles'

export type HeaderCoreProps = {
  title?: string | null
  titleVariant?: TypographyVariantType
  backgroundColor?: string
  showGoBack?: boolean
  onGoBack?: () => void
  withHorizontalPadding?: boolean
  leftComponent?: ReactNode
  rightComponent?: ReactNode
  middleComponent?: ReactNode
  style?: StyleProp<ViewStyle>
}

export function HeaderCore({
  title,
  titleVariant,
  backgroundColor,
  showGoBack = false,
  onGoBack,
  withHorizontalPadding = true,
  leftComponent,
  middleComponent,
  rightComponent,
  style,
}: HeaderCoreProps) {
  const { theme } = useAppTheme()
  const insets = useSafeAreaInsets()
  const { root, leftStyles, middleStyles, rightStyles } = getStyles({
    backgroundColor,
    withHorizontalPadding,
    insets,
  })
  const navigation = useNavigation()

  return (
    <View style={[root, style]}>
      <View style={leftStyles}>
        {leftComponent}
        {!leftComponent && showGoBack && (
          <TouchableOpacity
            onPress={() => (onGoBack ? onGoBack() : navigation.goBack())}
          >
            <ArrowLeftIcon
              fill={theme.color.icon.primary}
              width={24}
              height={24}
            />
          </TouchableOpacity>
        )}
      </View>

      <View style={middleStyles}>
        {middleComponent}
        {!middleComponent && title && (
          <AppText
            text={title}
            numberOfLines={1}
            variant={titleVariant ?? 'h4Semibold18_24'}
          />
        )}
      </View>

      <View style={rightStyles}>{rightComponent}</View>
    </View>
  )
}
