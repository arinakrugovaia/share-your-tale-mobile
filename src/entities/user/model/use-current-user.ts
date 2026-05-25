import { useQuery } from '@apollo/client/react'
import { UserMeDocument } from '../api/query/__generated__/user-me.query.generated'

export const useCurrentUser = () => {
  const { data, loading, error } = useQuery(UserMeDocument)

  const currentUser = data?.userMe

  return {
    currentUser,
    loading,
    error,
  }
}
