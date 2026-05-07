import {
  InputDefault,
  InputDefaultProps,
} from '@shared/ui/form/input/input-default'
import { CheckIcon } from '@shared/assets/icons'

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
  return (
    <InputDefault
      {...inputProps}
      value={value}
      onChangeText={onChangeText}
      success={success}
      label="Email"
      rightSlot={
        success
          ? (color) => <CheckIcon stroke={color} width={20} height={20} />
          : undefined
      }
    />
  )
}
