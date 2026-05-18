import { View } from 'react-native'
import { useAppTheme } from '@shared/libs/theme'
import { useTranslation } from 'react-i18next'
import { moderateScale } from '@shared/libs/styles'
import { BaseLayout } from '@shared/ui/layout/base-layout'
import { SafeAreaLayout } from '@shared/ui/layout/safe-area-layout'
import { TiltedLabelText } from '@shared/ui/text/tilted-label-text'
import { CircleCheckIcon } from '@shared/assets/icons'
import { AppText } from '@shared/ui/text/app-text'
import { ButtonDefault } from '@shared/ui/button/button-default'
import { getStyles } from './sign-up-success.styles'

type SignUpSuccessProps = {
  onContinuePress: () => void
}

export function SignUpSuccess({ onContinuePress }: SignUpSuccessProps) {
  const { t } = useTranslation('auth')
  const { theme } = useAppTheme()
  const { root, content, text } = getStyles()

  return (
    <BaseLayout>
      <SafeAreaLayout edges={['bottom']} containerStyle={root}>
        <View style={content}>
          <TiltedLabelText text={t('congrats')} angle="small" />

          <View style={text}>
            <CircleCheckIcon
              width={moderateScale(18)}
              height={moderateScale(18)}
              color={theme.color.icon.accent}
            />
            <AppText text={t('registerSuccessText')} variant="p5Regular16_22" />
          </View>

          <ButtonDefault
            text={t('continue')}
            onPress={onContinuePress}
            size="large"
          />
        </View>
      </SafeAreaLayout>
    </BaseLayout>
  )
}
