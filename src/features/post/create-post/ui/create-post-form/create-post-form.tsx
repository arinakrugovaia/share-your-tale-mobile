import { useState } from 'react'
import { View } from 'react-native'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAppTheme } from '@shared/libs/theme'
import { UploadFile, FILE_CATEGORY } from '@shared/api/files'
import { fileService } from '@shared/services/file-service'
import { InputDefault } from '@shared/ui/form/input/input-default'
import { ButtonDefault } from '@shared/ui/button/button-default'
import { AppText } from '@shared/ui/text/app-text'
import { useCreatePostSchema } from '../../model/use-create-post-schema'
import { ImagePickerField } from '../../ui/image-picker-field'
import { CreatePostFormValues } from '../../types/types'
import { CreatePostRequest } from '@shared/libs/apollo/__generated__/schema-types'
import { getStyles } from './create-post-form.styles'

type CreatePostFormProps = {
  onSubmit: (data: CreatePostRequest) => Promise<void>
}

export function CreatePostForm({ onSubmit }: CreatePostFormProps) {
  const [file, setFile] = useState<UploadFile | null>(null)

  const { t } = useTranslation('post')
  const { theme } = useAppTheme()
  const { root, fields } = getStyles()

  const { createPostSchema } = useCreatePostSchema()

  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    formState: { isValid, isSubmitting, errors },
  } = useForm({
    resolver: zodResolver(createPostSchema),
    defaultValues: {
      title: '',
      description: '',
    },
    mode: 'onTouched',
  })

  const submit = async (data: CreatePostFormValues) => {
    try {
      if (!file) {
        setError('root', { message: t('imageRequired') })
        return
      }

      const mediaUrl = await fileService.uploadFile(file, FILE_CATEGORY.POSTS)

      await onSubmit({
        ...data,
        mediaUrl,
      })
    } catch (error) {
      setError('root', {
        message: error instanceof Error ? error.message : t('unknownError'),
      })
    }
  }

  return (
    <View style={root}>
      <ImagePickerField value={file} onChange={setFile} />

      <View style={fields}>
        <Controller
          name="title"
          control={control}
          render={({ field }) => (
            <InputDefault
              value={field.value}
              onBlur={field.onBlur}
              onChangeText={(text) => {
                clearErrors('root')
                field.onChange(text)
              }}
              error={!!errors.title?.message}
              helperText={errors.title?.message}
              label={t('title')}
              placeholder={t('titlePlaceholder')}
            />
          )}
        />
        <Controller
          name="description"
          control={control}
          render={({ field }) => (
            <InputDefault
              value={field.value}
              onBlur={field.onBlur}
              onChangeText={(text) => {
                clearErrors('root')
                field.onChange(text)
              }}
              error={!!errors.description?.message}
              helperText={errors.description?.message}
              label={t('body')}
              placeholder={t('postPlaceholder')}
              multiline
            />
          )}
        />

        {errors.root?.message && (
          <AppText
            text={errors.root?.message}
            variant="p5Regular16_22"
            color={theme.color.text.negative}
          />
        )}
      </View>

      <ButtonDefault
        disabled={!isValid || !file}
        loading={isSubmitting}
        text={t('publish')}
        onPress={handleSubmit(submit)}
        size="large"
      />
    </View>
  )
}
