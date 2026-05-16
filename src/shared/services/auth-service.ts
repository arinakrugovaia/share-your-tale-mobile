import { tokenStorage } from '@shared/storage'
import { accessTokenVar, apolloClient } from '@shared/libs/apollo'

export class AuthService {
  setToken = async (token: string) => {
    await tokenStorage.setToken(token)

    accessTokenVar(token)
  }

  logout = async () => {
    await tokenStorage.removeToken()

    accessTokenVar(null)

    await apolloClient.clearStore()
  }

  getToken = async () => {
    const token = await tokenStorage.getToken()

    accessTokenVar(token)

    return token
  }

  token = () => tokenStorage.getToken()
}

export const authService = new AuthService()
