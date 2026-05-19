import { PostFilterType } from '@shared/libs/apollo/__generated__/schema-types'

export const POST_FILTER: Record<PostFilterType, PostFilterType> = {
  NEW: 'NEW',
  TOP: 'TOP',
} as const

export const POST_FILTER_LABELS: Record<PostFilterType, string> = {
  NEW: 'New',
  TOP: 'Top',
}
