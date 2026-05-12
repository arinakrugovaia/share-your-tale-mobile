import { createContext } from 'react'

type AuthContextType = {
  token: string | null
  isAuth: boolean
  setToken: (token: string | null) => void
  logout: () => void
  initLoading: boolean
}

export const AuthContext = createContext<AuthContextType | null>(null)
