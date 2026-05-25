import { View } from 'react-native'
import { useTranslation } from 'react-i18next'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useAppTheme } from '@shared/libs/theme'
import { ModalDefault } from '@shared/ui/modal/modal-default'
import { ButtonText } from '@shared/ui/button/button-text'
import { getStyles } from './edit-avatar-modal.styles'

type EditAvatarModalProps = {
  visible: boolean
  onTakePhoto: () => void
  onChooseLibrary: () => void
  onDeletePhoto: () => void
  onCancel: () => void
}

export function EditAvatarModal({
  visible,
  onTakePhoto,
  onChooseLibrary,
  onDeletePhoto,
  onCancel,
}: EditAvatarModalProps) {
  const { t } = useTranslation('profile')
  const insets = useSafeAreaInsets()
  const { theme } = useAppTheme()
  const { container, block, buttonWrapper, line } = getStyles({ theme, insets })

  return (
    <ModalDefault visible={visible} contentContainerStyles={container}>
      <View style={block}>
        <View style={buttonWrapper}>
          <ButtonText
            variant="accent"
            text={t('takePhoto')}
            onPress={onTakePhoto}
          />
        </View>

        <View style={line} />

        <View style={buttonWrapper}>
          <ButtonText
            variant="accent"
            text={t('chooseFromLibrary')}
            onPress={onChooseLibrary}
          />
        </View>

        <View style={line} />

        <View style={buttonWrapper}>
          <ButtonText
            variant="danger"
            text={t('deletePhoto')}
            onPress={onDeletePhoto}
          />
        </View>
      </View>

      <View style={block}>
        <View style={buttonWrapper}>
          <ButtonText variant="accent" text={t('cancel')} onPress={onCancel} />
        </View>
      </View>
    </ModalDefault>
  )
}
