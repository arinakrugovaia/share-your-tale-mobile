import { PRIMARY_FONT, SECONDARY_FONT } from './font-family'
import { moderateScale } from '@shared/libs/styles'

export type TypographyVariantType = keyof typeof TYPOGRAPHY

export const TYPOGRAPHY = {
  /* title */
  h1Regular55_60: {
    fontSize: moderateScale(55),
    lineHeight: moderateScale(60),
    ...SECONDARY_FONT.regular,
  },
  h2SemiBold32_36: {
    fontSize: moderateScale(32),
    lineHeight: moderateScale(36),
    ...PRIMARY_FONT.semiBold,
  },
  h2Medium32_36: {
    fontSize: moderateScale(32),
    lineHeight: moderateScale(36),
    ...PRIMARY_FONT.medium,
  },
  h3SemiBold20_26: {
    fontSize: moderateScale(20),
    lineHeight: moderateScale(26),
    ...PRIMARY_FONT.semiBold,
  },

  /* headline */
  h4Semibold18_24: {
    fontSize: moderateScale(18),
    lineHeight: moderateScale(24),
    ...PRIMARY_FONT.semiBold,
  },
  h5Semibold14_20: {
    fontSize: moderateScale(14),
    lineHeight: moderateScale(20),
    ...PRIMARY_FONT.semiBold,
  },

  /* body */
  p1Medium18_24: {
    fontSize: moderateScale(18),
    lineHeight: moderateScale(24),
    ...PRIMARY_FONT.medium,
  },
  p2Medium16_22: {
    fontSize: moderateScale(16),
    lineHeight: moderateScale(22),
    ...PRIMARY_FONT.medium,
  },
  p3Medium14_20: {
    fontSize: moderateScale(14),
    lineHeight: moderateScale(20),
    ...PRIMARY_FONT.medium,
  },
  p4Regular18_24: {
    fontSize: moderateScale(18),
    lineHeight: moderateScale(24),
    ...PRIMARY_FONT.regular,
  },
  p5Regular16_22: {
    fontSize: moderateScale(16),
    lineHeight: moderateScale(22),
    ...PRIMARY_FONT.regular,
  },
  p6Regular14_20: {
    fontSize: moderateScale(14),
    lineHeight: moderateScale(20),
    ...PRIMARY_FONT.regular,
  },

  /* caption */
  c1Regular12_16: {
    fontSize: moderateScale(12),
    lineHeight: moderateScale(16),
    ...PRIMARY_FONT.regular,
  },
}
