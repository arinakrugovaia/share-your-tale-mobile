import { ROUTES } from '@shared/navigation'
import { BookmarkIcon, HomeIcon, PhotoIcon } from '@shared/assets/icons'

export const getBottomTabIcon = (
  routeName: string,
  color: string,
  size: number,
) => {
  switch (routeName) {
    case ROUTES.AUTHORIZED.MAIN:
      return <HomeIcon fill={color} height={size} width={size} />

    case ROUTES.AUTHORIZED.FAVORITES:
      return <BookmarkIcon fill={color} height={size} width={size} />

    case ROUTES.AUTHORIZED.MY_POSTS:
      return <PhotoIcon fill={color} height={size} width={size} />

    default:
      return null
  }
}
