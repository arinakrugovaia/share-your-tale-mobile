import { PRIMARY_FONT, SECONDARY_FONT } from './font-family'

export type TypographyVariantType = keyof typeof TYPOGRAPHY

export const TYPOGRAPHY = {
  /* title */
  h1Regular55_55: {
    fontSize: 55,
    lineHeight: 55,
    ...SECONDARY_FONT.regular,
  },
  h2SemiBold32_32: {
    fontSize: 32,
    lineHeight: 32,
    ...PRIMARY_FONT.semiBold,
  },
  h2Medium32_32: {
    fontSize: 32,
    lineHeight: 32,
    ...PRIMARY_FONT.medium,
  },
  h3SemiBold20_24: {
    fontSize: 20,
    lineHeight: 24,
    ...PRIMARY_FONT.semiBold,
  },

  /* headline */
  h4Semibold18_20: {
    fontSize: 18,
    lineHeight: 20,
    ...PRIMARY_FONT.semiBold,
  },
  h5Semibold14_14: {
    fontSize: 14,
    lineHeight: 14,
    ...PRIMARY_FONT.semiBold,
  },

  /* body */
  p1Medium18_18: {
    fontSize: 18,
    lineHeight: 18,
    ...PRIMARY_FONT.medium,
  },
  p2Medium16_16: {
    fontSize: 16,
    lineHeight: 16,
    ...PRIMARY_FONT.medium,
  },
  p3Medium14_14: {
    fontSize: 14,
    lineHeight: 20,
    ...PRIMARY_FONT.medium,
  },
  p4Regular18_18: {
    fontSize: 18,
    lineHeight: 18,
    ...PRIMARY_FONT.regular,
  },
  p5Regular16_16: {
    fontSize: 16,
    lineHeight: 16,
    ...PRIMARY_FONT.regular,
  },
  p6Regular14_14: {
    fontSize: 14,
    lineHeight: 20,
    ...PRIMARY_FONT.regular,
  },

  /* caption */
  c1Regular12_12: {
    fontSize: 12,
    lineHeight: 12,
    ...PRIMARY_FONT.regular,
  },
}
