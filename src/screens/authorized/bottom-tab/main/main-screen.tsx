import { View } from 'react-native'
import { useTranslation } from 'react-i18next'
import { DrawerActions } from '@react-navigation/native'
import { MainScreenProps } from '@shared/navigation'
import { BaseLayout } from '@shared/ui/layout/base-layout'
import { HeaderDefault } from '@shared/ui/header/header-default'

export function MainScreen({ navigation }: MainScreenProps) {
  const { t } = useTranslation('common')

  return (
    <BaseLayout
      header={
        <HeaderDefault
          title={t('greeting', { name: 'User' })}
          onPressAvatar={() => navigation.dispatch(DrawerActions.openDrawer())}
        />
      }
    >
      <View></View>
    </BaseLayout>
  )
}
