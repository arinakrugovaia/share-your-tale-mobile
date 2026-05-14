import { LoaderSizeType } from './loader'
import { moderateScale } from '@shared/libs/styles'

type StyleProps = {
  size: LoaderSizeType
}

export const getStyles = ({ size }: StyleProps) => {
  const { width, height } = getSizeStyles(size)

  return {
    width: moderateScale(width),
    height: moderateScale(height),
  }
}

const getSizeStyles = (size: LoaderSizeType) => {
  switch (size) {
    case 'small':
      return {
        width: 16,
        height: 16,
      }
    case 'medium':
      return {
        width: 24,
        height: 24,
      }
    case 'large':
      return {
        width: 40,
        height: 40,
      }
    default:
      return {
        width: 24,
        height: 24,
      }
  }
}
