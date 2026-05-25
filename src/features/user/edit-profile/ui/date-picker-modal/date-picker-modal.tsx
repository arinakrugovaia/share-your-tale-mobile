import { useEffect, useState } from 'react'
import { View } from 'react-native'
import DatePicker from 'react-native-date-picker'
import { useTranslation } from 'react-i18next'
import { APP_LIGHT_THEME_ID, useAppTheme } from '@shared/libs/theme'
import { ModalDefault } from '@shared/ui/modal/modal-default'
import { ButtonText } from '@shared/ui/button/button-text'
import { getStyles } from './date-picker-modal.styles'

type DatePickerModalProps = {
  visible: boolean
  value?: string
  onConfirm: (val: string) => void
  onCancel: () => void
}

export function DatePickerModal({
  visible,
  value,
  onConfirm,
  onCancel,
}: DatePickerModalProps) {
  const [date, setDate] = useState(new Date())

  const { t } = useTranslation('profile')
  const { theme } = useAppTheme()
  const { container, block, buttonWrapper, line, datePicker } = getStyles({
    theme,
  })

  const pickerTheme = theme.id === APP_LIGHT_THEME_ID ? 'light' : 'dark'

  useEffect(() => {
    if (value) {
      setDate(new Date(value))
    } else {
      setDate(new Date())
    }
  }, [value, visible])

  const handleConfirm = () => {
    const iso = date.toISOString().split('T')[0]
    onConfirm(iso)
  }

  return (
    <ModalDefault visible={visible} contentContainerStyles={container}>
      <View style={block}>
        <DatePicker
          style={datePicker}
          date={date}
          onDateChange={setDate}
          mode="date"
          theme={pickerTheme}
        />
      </View>

      <View style={block}>
        <View style={buttonWrapper}>
          <ButtonText
            variant="accent"
            text={t('confirm')}
            onPress={handleConfirm}
          />
        </View>

        <View style={line} />

        <View style={buttonWrapper}>
          <ButtonText variant="danger" text={t('cancel')} onPress={onCancel} />
        </View>
      </View>
    </ModalDefault>
  )
}
