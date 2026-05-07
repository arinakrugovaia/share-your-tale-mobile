import { View } from 'react-native'
import { DrawerActions } from '@react-navigation/native'
import { useTranslation } from 'react-i18next'
import { FavoritesScreenProps } from '@shared/navigation'
import { BaseLayout } from '@shared/ui/layout/base-layout'
import { HeaderDefault } from '@shared/ui/header/header-default'

export function FavoritesScreen({ navigation }: FavoritesScreenProps) {
  const { t } = useTranslation('common')

  return (
    <BaseLayout
      header={
        <HeaderDefault
          title={t('tabFavorites')}
          onPressAvatar={() => navigation.dispatch(DrawerActions.openDrawer())}
        />
      }
    >
      <View></View>
    </BaseLayout>
  )
}
