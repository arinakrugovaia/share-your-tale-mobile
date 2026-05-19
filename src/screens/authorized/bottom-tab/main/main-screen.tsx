import { useRef, useState } from 'react'
import { View } from 'react-native'
import { useTranslation } from 'react-i18next'
import { FlashListRef } from '@shopify/flash-list'
import { DrawerActions, useScrollToTop } from '@react-navigation/native'
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'
import { MainScreenProps, ROUTES } from '@shared/navigation'
import { useQuery } from '@apollo/client/react'
import { PostFilterType } from '@shared/libs/apollo/__generated__/schema-types'
import { UserMeDocument } from '@entities/user/api/query/__generated__/user-me.query.generated'
import { PostDetailsFragment } from '@entities/post/api/fragments/__generated__/post-details.fragment.generated'
import { BaseLayout } from '@shared/ui/layout/base-layout'
import { HeaderDefault } from '@shared/ui/header/header-default'
import { TabContainer } from '@shared/ui/tab/tab-container'
import { TabItem } from '@shared/ui/tab/tab-item'
import { POST_FILTER, POST_FILTER_LABELS } from '@entities/post'
import { useInfinitePosts } from '@features/post/posts'
import { PostsList } from '@widgets/posts-list'
import { getStyles } from './main-screen.styles'

export function MainScreen({ navigation }: MainScreenProps) {
  const [filter, setFilter] = useState<PostFilterType>(POST_FILTER.NEW)

  const listRef = useRef<FlashListRef<PostDetailsFragment>>(null)

  useScrollToTop(listRef)

  const { t } = useTranslation()
  const bottomTabHeight = useBottomTabBarHeight()
  const { tabs, postsStyles } = getStyles({ bottomTabHeight })

  const { posts, loadMore, loading, refresh, error } = useInfinitePosts(filter)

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
        ref={listRef}
        key={filter}
        posts={posts}
        error={error}
        loading={loading && !posts.length}
        empty={!loading && !posts.length}
        onLoadMore={loadMore}
        onRefresh={refresh}
        emptyDescription={t('noPosts')}
        errorDescription={t('somethingWrong')}
        onPostPress={(postId) =>
          navigation.navigate(ROUTES.AUTHORIZED.POST_DETAILS, { postId })
        }
        contentContainerStyle={postsStyles}
      />
    </BaseLayout>
  )
}
