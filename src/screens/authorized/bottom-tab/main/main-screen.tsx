import { useState } from 'react'
import { View } from 'react-native'
import { DrawerActions } from '@react-navigation/native'
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'
import { useTranslation } from 'react-i18next'
import { PostFilterType } from '@shared/libs/apollo/__generated__/schema-types'
import { POST_FILTER, POST_FILTER_LABELS } from '@entities/post'
import { MainScreenProps, ROUTES } from '@shared/navigation'
import { BaseLayout } from '@shared/ui/layout/base-layout'
import { HeaderDefault } from '@shared/ui/header/header-default'
import { TabContainer } from '@shared/ui/tab/tab-container'
import { TabItem } from '@shared/ui/tab/tab-item'
import { PostsList } from '@features/post/posts-list'
import { getStyles } from './main-screen.styles'
import { useQuery } from '@apollo/client/react'
import { UserMeDocument } from '@entities/user/api/query/__generated__/user-me.query.generated'

export function MainScreen({ navigation }: MainScreenProps) {
  const [filter, setFilter] = useState<PostFilterType>(POST_FILTER.NEW)

  const { t } = useTranslation('common')
  const bottomTabHeight = useBottomTabBarHeight()
  const { tabs, posts } = getStyles({ bottomTabHeight })

  const { data } = useQuery(UserMeDocument)

  return (
    <BaseLayout
      header={
        <HeaderDefault
          title={t('greeting', { name: data?.userMe.firstName ?? 'User' })}
          onPressAvatar={() => navigation.dispatch(DrawerActions.openDrawer())}
        />
      }
    >
      <View style={tabs}>
        <TabContainer
          items={Object.values(POST_FILTER)}
          value={filter}
          onChange={setFilter}
          renderItem={(item, { active, onPress }) => (
            <TabItem
              key={item}
              label={POST_FILTER_LABELS[item]}
              onPress={onPress}
              active={active}
            />
          )}
        />
      </View>
      <PostsList
        filter={filter}
        contentContainerStyle={posts}
        onPostPress={(postId) =>
          navigation.navigate(ROUTES.AUTHORIZED.POST_DETAILS, { postId })
        }
      />
    </BaseLayout>
  )
}
