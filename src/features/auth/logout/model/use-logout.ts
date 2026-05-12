import { useAuth } from '@app/providers'

export const useLogout = () => {
  const { logout } = useAuth()

  return {
    logout,
  }
}
