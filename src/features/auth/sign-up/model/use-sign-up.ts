import { useAuth } from '@app/providers'
import { useMutation } from '@apollo/client/react'
import { SignUpDocument } from '@entities/auth/api/mutations/__generated__/sign-up.mutation.generated'

export const useSignUp = () => {
  const { setToken } = useAuth()

  const [signUpMutation, state] = useMutation(SignUpDocument)

  const signUp = async (
    email: string,
    password: string,
    passwordConfirm: string,
  ) => {
    const { data } = await signUpMutation({
      variables: {
        input: {
          email,
          password,
          passwordConfirm,
        },
      },
    })

    const token = data?.userSignUp.token
    if (token) setToken(token)
  }

  return {
    signUp,
    ...state,
  }
}
