import { getPostLink } from '@entities/post'
import { Share } from 'react-native'

export const useSharePost = () => {
  const handleSharePost = async (id: string, title: string) => {
    const url = getPostLink(id)

    try {
      await Share.share({
        url,
        message: `${title}\n${url}`,
        title: title,
      })
    } catch (error) {
      console.log('[sharePost error]', error)
    }
  }

  return { sharePost: handleSharePost }
}
