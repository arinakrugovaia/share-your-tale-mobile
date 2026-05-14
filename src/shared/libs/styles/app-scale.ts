import { APP_SIZES } from './app-sizes'

const { bigSide: height, smallSide: width } = APP_SIZES.screen

const guidelineBaseWidth = 375
const guidelineBaseHeight = 812

const scale = (size: number) => {
  return (width / guidelineBaseWidth) * size
}

const verticalScale = (size: number) => (height / guidelineBaseHeight) * size

const moderateScale = (size: number, factor = 0.5) => {
  return size + (scale(size) - size) * factor
}

export { moderateScale, scale, verticalScale }
