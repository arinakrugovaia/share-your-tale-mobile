import { View } from 'react-native'
import { useTranslation } from 'react-i18next'
import { EditProfileScreenProps } from '@shared/navigation'
import { BaseLayout } from '@shared/ui/layout/base-layout'
import { HeaderBack } from '@shared/ui/header/header-back'

export function EditProfileScreen({ navigation }: EditProfileScreenProps) {
  const { t } = useTranslation('profile')

  return (
    <BaseLayout
      header={
        <HeaderBack title={t('title')} onGoBack={() => navigation.goBack()} />
      }
    >
      <View></View>
    </BaseLayout>
  )
}
