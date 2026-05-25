import {
  InputDefault,
  InputDefaultProps,
} from '@shared/ui/form/input/input-default'
import { CheckIcon } from '@shared/assets/icons'
import { useTranslation } from 'react-i18next'

type InputEmailProps = Omit<
  InputDefaultProps,
  'leftSlot' | 'rightSlot' | 'label'
>

export function InputEmail({
  value,
  onChangeText,
  success,
  ...inputProps
}: InputEmailProps) {
  const { t } = useTranslation('auth')

  return (
    <InputDefault
      {...inputProps}
      value={value}
      onChangeText={onChangeText}
      success={success}
      label={t('email')}
      rightSlot={
        success
          ? (color) => <CheckIcon stroke={color} width={20} height={20} />
          : undefined
      }
    />
  )
}
