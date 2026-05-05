import { useState } from 'react'
import {
  InputDefault,
  InputDefaultProps,
} from '@shared/ui/form/input/input-default'
import { ButtonCore } from '@shared/ui/button/button-core'
import { EyeClosedIcon, EyeOpenedIcon } from '@shared/assets/icons'

type InputPasswordProps = Omit<
  InputDefaultProps,
  'rightSlot' | 'leftSlot' | 'label'
>

export function InputPassword({
  value,
  onChangeText,
  ...inputProps
}: InputPasswordProps) {
  const [isSecure, setIsSecure] = useState(true)

  return (
    <InputDefault
      {...inputProps}
      value={value}
      onChangeText={onChangeText}
      label="Password"
      secureTextEntry={isSecure}
      rightSlot={(color) => (
        <ButtonCore
          accessibilityLabel="Toggle password visibility"
          onPress={() => setIsSecure((prev) => !prev)}
        >
          {isSecure ? (
            <EyeClosedIcon fill={color} width={20} height={20} />
          ) : (
            <EyeOpenedIcon fill={color} width={20} height={20} />
          )}
        </ButtonCore>
      )}
    />
  )
}
