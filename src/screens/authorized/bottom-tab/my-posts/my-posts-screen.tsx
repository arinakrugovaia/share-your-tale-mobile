import { View } from 'react-native'
import { useTranslation } from 'react-i18next'
import { DrawerActions } from '@react-navigation/native'
import { BaseLayout } from '@shared/ui/layout/base-layout'
import { HeaderDefault } from '@shared/ui/header/header-default'
import { MyPostsScreenProps } from '@shared/navigation'

export function MyPostsScreen({ navigation }: MyPostsScreenProps) {
  const { t } = useTranslation('common')

  return (
    <BaseLayout
      header={
        <HeaderDefault
          title={t('tabMyPosts')}
          onPressAvatar={() => navigation.dispatch(DrawerActions.openDrawer())}
        />
      }
    >
      <View></View>
    </BaseLayout>
  )
}
