import { ROUTES } from '@shared/navigation'
import { BookmarkIcon, HomeIcon, PhotoIcon } from '@shared/assets/icons'
import { moderateScale } from '@shared/libs/styles'

export const getBottomTabIcon = (
  routeName: string,
  color: string,
  size: number,
) => {
  switch (routeName) {
    case ROUTES.AUTHORIZED.MAIN:
      return (
        <HomeIcon
          fill={color}
          height={moderateScale(size)}
          width={moderateScale(size)}
        />
      )

    case ROUTES.AUTHORIZED.FAVORITES:
      return (
        <BookmarkIcon
          fill={color}
          height={moderateScale(size)}
          width={moderateScale(size)}
        />
      )

    case ROUTES.AUTHORIZED.MY_POSTS:
      return (
        <PhotoIcon
          fill={color}
          height={moderateScale(size)}
          width={moderateScale(size)}
        />
      )

    default:
      return null
  }
}
