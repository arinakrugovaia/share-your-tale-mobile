import { PRIMARY_FONT, SECONDARY_FONT } from './font-family'

export type TypographyVariantType = keyof typeof TYPOGRAPHY

export const TYPOGRAPHY = {
  /* title */
  h1Regular55_60: {
    fontSize: 55,
    lineHeight: 60,
    ...SECONDARY_FONT.regular,
  },
  h2SemiBold32_36: {
    fontSize: 32,
    lineHeight: 36,
    ...PRIMARY_FONT.semiBold,
  },
  h2Medium32_36: {
    fontSize: 32,
    lineHeight: 36,
    ...PRIMARY_FONT.medium,
  },
  h3SemiBold20_26: {
    fontSize: 20,
    lineHeight: 26,
    ...PRIMARY_FONT.semiBold,
  },

  /* headline */
  h4Semibold18_24: {
    fontSize: 18,
    lineHeight: 24,
    ...PRIMARY_FONT.semiBold,
  },
  h5Semibold14_20: {
    fontSize: 14,
    lineHeight: 20,
    ...PRIMARY_FONT.semiBold,
  },

  /* body */
  p1Medium18_24: {
    fontSize: 18,
    lineHeight: 24,
    ...PRIMARY_FONT.medium,
  },
  p2Medium16_22: {
    fontSize: 16,
    lineHeight: 22,
    ...PRIMARY_FONT.medium,
  },
  p3Medium14_20: {
    fontSize: 14,
    lineHeight: 20,
    ...PRIMARY_FONT.medium,
  },
  p4Regular18_24: {
    fontSize: 18,
    lineHeight: 24,
    ...PRIMARY_FONT.regular,
  },
  p5Regular16_22: {
    fontSize: 16,
    lineHeight: 22,
    ...PRIMARY_FONT.regular,
  },
  p6Regular14_20: {
    fontSize: 14,
    lineHeight: 20,
    ...PRIMARY_FONT.regular,
  },

  /* caption */
  c1Regular12_16: {
    fontSize: 12,
    lineHeight: 16,
    ...PRIMARY_FONT.regular,
  },
}
