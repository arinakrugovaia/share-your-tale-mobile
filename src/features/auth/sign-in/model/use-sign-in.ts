import { useMutation } from '@apollo/client/react'
import { SignInDocument } from '@entities/auth/api/mutations/__generated__/sign-in.mutation.generated'
import { authService } from '@shared/services'

export const useSignIn = () => {
  const [signInMutation, state] = useMutation(SignInDocument)

  const handleSignIn = async (email: string, password: string) => {
    const { data } = await signInMutation({
      variables: {
        input: {
          email,
          password,
        },
      },
    })

    const response = data?.userSignIn

    if (response?.problem) {
      throw new Error(response.problem.message)
    }

    const token = response?.token
    if (token) await authService.setToken(token)
  }

  return {
    signIn: handleSignIn,
    ...state,
  }
}
