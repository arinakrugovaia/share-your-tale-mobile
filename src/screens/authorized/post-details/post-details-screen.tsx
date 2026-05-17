import { ScrollView } from 'react-native'
import { PostDetailsScreenProps } from '@shared/navigation'
import { useTranslation } from 'react-i18next'
import { BaseLayout } from '@shared/ui/layout/base-layout'
import { HeaderBack } from '@shared/ui/header/header-back'
import { FeedbackView } from '@shared/ui/screen-state/feedback-view'
import { LoadingView } from '@shared/ui/screen-state/loading-view'
import { PostDetails, usePost } from '@entities/post'
import { useToggleLike } from '@features/post/toggle-like'
import { useSharePost } from '@features/post/share-post'
import { getStyles } from './post-details-screen.styles'

export function PostDetailsScreen({
  navigation,
  route,
}: PostDetailsScreenProps) {
  const { postId } = route.params
  const { toggleLike } = useToggleLike()
  const { sharePost } = useSharePost()

  const { t } = useTranslation()
  const { container } = getStyles()

  const { post, error, loading } = usePost(postId)

  if (loading) return <LoadingView />

  return (
    <BaseLayout
      header={
        <HeaderBack
          title={post?.title ?? 'Post'}
          onGoBack={() => navigation.goBack()}
        />
      }
      overlay={error && <FeedbackView description={t('somethingWrong')} />}
    >
      {post && (
        <ScrollView style={container}>
          <PostDetails
            post={post}
            onLikePress={() => toggleLike(post.id, post.isLiked)}
            onSharePress={() => sharePost(post.id, post.title)}
          />
        </ScrollView>
      )}
    </BaseLayout>
  )
}
