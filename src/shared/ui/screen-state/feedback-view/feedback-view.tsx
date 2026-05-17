import { StyleProp, View, ViewStyle } from 'react-native'
import { useTranslation } from 'react-i18next'
import { useAppTheme } from '@shared/libs/theme'
import { TiltedLabelText } from '@shared/ui/text/tilted-label-text'
import { AppText } from '@shared/ui/text/app-text'
import { getStyles } from './feedback-view.styles'

type FeedbackViewProps = {
  label?: string
  description: string
  style?: StyleProp<ViewStyle>
}

export function FeedbackView({ label, description, style }: FeedbackViewProps) {
  const { t } = useTranslation()
  const { theme } = useAppTheme()
  const { root, textStyles } = getStyles({ theme })

  return (
    <View style={[root, style]}>
      <TiltedLabelText angle="small" text={label ?? t('oops')} />
      <AppText style={textStyles} text={description} variant="p2Medium16_22" />
    </View>
  )
}
