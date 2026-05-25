import { ReactNode } from 'react'
import { Modal, ModalProps, View } from 'react-native'
import { getStyles } from './modal-core.styles'

export type ModalCoreProps = {
  children: ReactNode
  visible: boolean
} & ModalProps

export function ModalCore({
  children,
  visible,
  ...modalProps
}: ModalCoreProps) {
  const { root } = getStyles()

  return (
    <Modal visible={visible} animationType="fade" transparent {...modalProps}>
      <View style={root}>{children}</View>
    </Modal>
  )
}
