import { View } from 'react-native'
import { useTranslation } from 'react-i18next'
import { CreatePostScreenProps } from '@shared/navigation'
import { BaseLayout } from '@shared/ui/layout/base-layout'
import { HeaderBack } from '@shared/ui/header/header-back'

export function CreatePostScreen({ navigation }: CreatePostScreenProps) {
  const { t } = useTranslation('post')

  return (
    <BaseLayout
      header={
        <HeaderBack
          title={t('createPost')}
          onGoBack={() => navigation.goBack()}
        />
      }
    >
      <View></View>
    </BaseLayout>
  )
}
