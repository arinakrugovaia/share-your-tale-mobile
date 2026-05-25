import { Alert, ScrollView } from 'react-native'
import { useTranslation } from 'react-i18next'
import { CreatePostScreenProps } from '@shared/navigation'
import { BaseLayout } from '@shared/ui/layout/base-layout'
import { HeaderBack } from '@shared/ui/header/header-back'
import { KeyboardAvoidingViewLayout } from '@shared/ui/layout/keyboard-avoiding-view-layout'
import { CreatePostRequest } from '@shared/libs/apollo/__generated__/schema-types'
import { CreatePostForm, useCreatePost } from '@features/post/create-post'
import { getStyles } from './create-post-screen.styles'

export function CreatePostScreen({ navigation }: CreatePostScreenProps) {
  const { t } = useTranslation(['common', 'post'])
  const { container } = getStyles()

  const { createPost } = useCreatePost()

  const handleCreatePost = async ({
    title,
    description,
    mediaUrl,
  }: CreatePostRequest) => {
    try {
      await createPost({ title, description, mediaUrl })

      navigation.goBack()
    } catch {
      Alert.alert(t('somethingWrong'))
    }
  }

  return (
    <BaseLayout
      header={
        <HeaderBack
          title={t('post:createPost')}
          onGoBack={() => navigation.goBack()}
        />
      }
    >
      <KeyboardAvoidingViewLayout>
        <ScrollView
          contentContainerStyle={container}
          keyboardShouldPersistTaps="handled"
        >
          <CreatePostForm onSubmit={handleCreatePost} />
        </ScrollView>
      </KeyboardAvoidingViewLayout>
    </BaseLayout>
  )
}
