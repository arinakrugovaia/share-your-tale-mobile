import { Image, Pressable, View } from 'react-native'
import { useTranslation } from 'react-i18next'
import * as ImagePicker from 'expo-image-picker'
import { UploadFile } from '@shared/api/files'
import { UploadIcon } from '@shared/assets/icons'
import { moderateScale } from '@shared/libs/styles'
import { useAppTheme } from '@shared/libs/theme'
import { AppText } from '@shared/ui/text/app-text'
import { getStyles } from './image-picker-field.styles'

type ImagePickerProps = {
  value: UploadFile | null
  onChange: (file: UploadFile) => void
}

export function ImagePickerField({ value, onChange }: ImagePickerProps) {
  const { t } = useTranslation('post')
  const { theme } = useAppTheme()

  const { root, textContainer, image } = getStyles({ theme })

  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: 'images',
      quality: 0.8,
    })

    if (result.canceled) return

    const asset = result.assets[0]

    onChange({
      uri: asset.uri,
      name: asset.fileName ?? `image-${Date.now()}.jpg`,
      type: asset.mimeType,
    })
  }

  return (
    <Pressable onPress={handlePickImage} style={root}>
      {value ? (
        <Image style={image} source={{ uri: value.uri }} />
      ) : (
        <View style={textContainer}>
          <UploadIcon
            width={moderateScale(38)}
            height={moderateScale(38)}
            fill={theme.color.icon.accent}
          />
          <AppText
            text={t('uploadPhoto')}
            variant="p3Medium14_20"
            color={theme.color.text.primary}
          />
        </View>
      )}
    </Pressable>
  )
}
