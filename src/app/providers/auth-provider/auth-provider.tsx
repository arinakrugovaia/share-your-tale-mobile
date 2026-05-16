import { ReactNode, useEffect, useState } from 'react'
import { tokenStorage } from '@shared/storage'
import { AuthContext } from '@entities/auth'
import { apolloClient } from '@shared/libs/apollo'

type AuthProviderProps = {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [token, setTokenState] = useState<string | null>(null)
  const [initLoading, setInitLoading] = useState(true)

  useEffect(() => {
    const init = async () => {
      const stored = await tokenStorage.getToken()
      setTokenState(stored)
      setInitLoading(false)
    }

    init()
  }, [])

  const setToken = async (newToken: string | null) => {
    setTokenState(newToken)

    if (newToken) {
      await tokenStorage.setToken(newToken)
    } else {
      await tokenStorage.removeToken()
    }
  }

  const logout = async () => {
    await tokenStorage.removeToken()
    await apolloClient.clearStore()
    setTokenState(null)
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        isAuth: !!token,
        setToken,
        logout,
        initLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
