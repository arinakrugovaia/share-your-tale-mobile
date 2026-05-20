import { useCallback, useRef } from 'react'
import { Alert } from 'react-native'
import { useTranslation } from 'react-i18next'
import { FlashListRef } from '@shopify/flash-list'
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'
import { DrawerActions, useScrollToTop } from '@react-navigation/native'
import { MyPostsScreenProps, ROUTES } from '@shared/navigation'
import { BaseLayout } from '@shared/ui/layout/base-layout'
import { HeaderDefault } from '@shared/ui/header/header-default'
import { FloatingButton } from '@shared/ui/button/floating-button'
import { PlusIcon } from '@shared/assets/icons'
import { PostDetailsFragment } from '@entities/post/api/fragments/__generated__/post-details.fragment.generated'
import { useMyPosts } from '@entities/post'
import { PostsList } from '@widgets/posts-list'
import { useDeletePost } from '@features/post/delete-post'
import { useCurrentUser } from '@entities/user'
import { getStyles } from './my-posts-screen.styles'

export function MyPostsScreen({ navigation }: MyPostsScreenProps) {
  const { t } = useTranslation('common')
  const bottomTabHeight = useBottomTabBarHeight()
  const { postsStyles } = getStyles({ bottomTabHeight })

  const listRef = useRef<FlashListRef<PostDetailsFragment>>(null)
  useScrollToTop(listRef)

  const { posts, loading, initLoading, error, loadMore, refresh } = useMyPosts()
  const { deletePost } = useDeletePost()
  const { currentUser } = useCurrentUser()

  const handleDelete = useCallback(
    async (id: string) => {
      try {
        await deletePost(id)
      } catch {
        Alert.alert(t('somethingWrong'))
      }
    },
    [deletePost, t],
  )

  return (
    <BaseLayout
      header={
        <HeaderDefault
          avatarUri={currentUser?.avatarUrl}
          title={t('tabMyPosts')}
          onPressAvatar={() => navigation.dispatch(DrawerActions.openDrawer())}
        />
      }
    >
      <PostsList
        ref={listRef}
        posts={posts}
        onPostDelete={handleDelete}
        error={error}
        loading={loading}
        initLoading={initLoading}
        onLoadMore={loadMore}
        onRefresh={refresh}
        onPostPress={(postId) =>
          navigation.navigate(ROUTES.AUTHORIZED.POST_DETAILS, { postId })
        }
        errorDescription={t('somethingWrong')}
        emptyDescription={t('youHaveNoPosts')}
        contentContainerStyle={postsStyles}
      />
      <FloatingButton
        icon={PlusIcon}
        isIconOutline
        onPress={() => navigation.navigate(ROUTES.AUTHORIZED.CREATE_POST)}
        bottomOffset={bottomTabHeight}
      />
    </BaseLayout>
  )
}
