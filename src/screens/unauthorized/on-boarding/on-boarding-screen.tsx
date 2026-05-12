import { View } from 'react-native'
import { useTranslation } from 'react-i18next'
import { OnBoardingScreenProps, ROUTES } from '@shared/navigation'
import { BACKGROUND_IMAGES } from '@shared/assets/images'
import { useAppTheme } from '@shared/libs/theme'
import { BaseLayout } from '@shared/ui/layout/base-layout'
import { SafeAreaLayout } from '@shared/ui/layout/safe-area-layout'
import { TiltedLabelText } from '@shared/ui/text/tilted-label-text'
import { AppText } from '@shared/ui/text/app-text'
import { ButtonDefault } from '@shared/ui/button/button-default'
import { ButtonText } from '@shared/ui/button/button-text'
import { getStyles } from './on-boarding-screen.styles'

export function OnBoardingScreen({ navigation }: OnBoardingScreenProps) {
  const { theme } = useAppTheme()
  const { t } = useTranslation(['common', 'auth'])
  const { root, label, shareLabel, signInContainer } = getStyles()

  return (
    <BaseLayout backgroundImage={BACKGROUND_IMAGES.onBoarding}>
      <SafeAreaLayout edges={['top', 'bottom']} containerStyle={root}>
        <View style={label}>
          <TiltedLabelText style={shareLabel} text={t('share')} angle="small" />
          <TiltedLabelText text={t('yourTale')} angle="large" />
        </View>

        <View>
          <View style={signInContainer}>
            <AppText
              text={t('auth:alreadyHaveAccount')}
              variant="p5Regular16_22"
              color={theme.color.text.onColor}
            />
            <ButtonText
              text={t('auth:login')}
              onPress={() => navigation.navigate(ROUTES.UNAUTHORIZED.SIGN_IN)}
              variant="accent"
              underlined
            />
          </View>

          <ButtonDefault
            text={t('auth:createAccount')}
            onPress={() => navigation.navigate(ROUTES.UNAUTHORIZED.SIGN_UP)}
            variant="secondary"
            size="large"
          />
        </View>
      </SafeAreaLayout>
    </BaseLayout>
  )
}
