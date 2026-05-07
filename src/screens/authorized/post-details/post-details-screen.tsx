import { View } from 'react-native'
import { PostDetailsScreenProps } from '@shared/navigation'
import { BaseLayout } from '@shared/ui/layout/base-layout'
import { HeaderBack } from '@shared/ui/header/header-back'

export function PostDetailsScreen({ navigation }: PostDetailsScreenProps) {
  return (
    <BaseLayout
      header={
        <HeaderBack title="Post name" onGoBack={() => navigation.goBack()} />
      }
    >
      <View></View>
    </BaseLayout>
  )
}
