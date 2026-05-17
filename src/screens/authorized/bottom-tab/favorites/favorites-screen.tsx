import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { FlashListRef } from '@shopify/flash-list'
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'
import { DrawerActions, useScrollToTop } from '@react-navigation/native'
import { FavoritesScreenProps, ROUTES } from '@shared/navigation'
import { BaseLayout } from '@shared/ui/layout/base-layout'
import { HeaderDefault } from '@shared/ui/header/header-default'
import { useFavoritePosts } from '@entities/post'
import { PostsList } from '@widgets/posts-list'
import { PostDetailsFragment } from '@entities/post/api/fragments/__generated__/post-details.fragment.generated'
import { getStyles } from './favorites-screen.styles'

export function FavoritesScreen({ navigation }: FavoritesScreenProps) {
  const { t } = useTranslation('common')
  const bottomTabHeight = useBottomTabBarHeight()
  const { postsStyles } = getStyles({ bottomTabHeight })

  const listRef = useRef<FlashListRef<PostDetailsFragment>>(null)
  useScrollToTop(listRef)

  const { posts, loading, error, loadMore, refresh } = useFavoritePosts()

  return (
    <BaseLayout
      header={
        <HeaderDefault
          title={t('tabFavorites')}
          onPressAvatar={() => navigation.dispatch(DrawerActions.openDrawer())}
        />
      }
    >
      <PostsList
        ref={listRef}
        posts={posts}
        error={error}
        loading={loading && !posts.length}
        empty={!loading && !posts.length}
        onLoadMore={loadMore}
        onRefresh={refresh}
        onPostPress={(postId) =>
          navigation.navigate(ROUTES.AUTHORIZED.POST_DETAILS, { postId })
        }
        errorDescription={t('somethingWrong')}
        emptyDescription={t('noFavorites')}
        contentContainerStyle={postsStyles}
      />
    </BaseLayout>
  )
}
