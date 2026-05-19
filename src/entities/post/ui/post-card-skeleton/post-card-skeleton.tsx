import { View } from 'react-native'
import { Skeleton } from '@shared/ui/skeleton'
import {
  APP_BORDER_RADIUS,
  moderateScale,
  verticalScale,
} from '@shared/libs/styles'
import { getStyles } from './post-card-skeleton.styles'
import { useAppTheme } from '@shared/libs/theme'

export function PostCardSkeleton() {
  const { theme } = useAppTheme()
  const { root, header, footer } = getStyles({ theme })
  const itemRadius = APP_BORDER_RADIUS.medium

  return (
    <View style={root}>
      <View style={header}>
        <Skeleton
          borderRadius={itemRadius}
          width={moderateScale(140)}
          height={verticalScale(22)}
        />
        <Skeleton
          borderRadius={itemRadius}
          width={moderateScale(70)}
          height={verticalScale(22)}
        />
      </View>

      <Skeleton borderRadius={itemRadius} height={verticalScale(226)} />

      <View style={footer}>
        <Skeleton
          borderRadius={itemRadius}
          width={moderateScale(100)}
          height={verticalScale(28)}
        />
        <Skeleton
          borderRadius={itemRadius}
          width={moderateScale(70)}
          height={verticalScale(28)}
        />
      </View>
    </View>
  )
}
