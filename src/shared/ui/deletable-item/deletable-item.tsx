import { ReactNode } from 'react'
import { Pressable } from 'react-native'
import { useTranslation } from 'react-i18next'
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable'
import { TrashIcon } from '@shared/assets/icons'
import { useAppTheme } from '@shared/libs/theme'
import { AppText } from '@shared/ui/text/app-text'
import { getStyles } from './deletable-item.styles'
import { moderateScale } from '@shared/libs/styles'

type DeletableItemProps = {
  children: ReactNode
  onDelete: () => void
}

export function DeletableItem({ children, onDelete }: DeletableItemProps) {
  const { t } = useTranslation()
  const { theme } = useAppTheme()
  const { deleteContainer, deleteText } = getStyles({ theme })

  const renderRightActions = () => {
    return (
      <Pressable onPress={onDelete} style={deleteContainer}>
        <TrashIcon width={28} height={28} fill={theme.color.icon.onColor} />
        <AppText
          style={deleteText}
          text={t('delete')}
          variant="p3Medium14_20"
        />
      </Pressable>
    )
  }

  return (
    <Swipeable
      renderRightActions={renderRightActions}
      overshootRight={false}
      rightThreshold={moderateScale(80)}
    >
      {children}
    </Swipeable>
  )
}
