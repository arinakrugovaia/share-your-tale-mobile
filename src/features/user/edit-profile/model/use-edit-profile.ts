import { useMutation } from '@apollo/client/react'
import { EditProfileDocument } from '@entities/user/api/mutations/__generated__/edit-profile.mutation.generated'
import { EditProfileRequest } from '@shared/libs/apollo/__generated__/schema-types'
import { useCallback } from 'react'

export const useEditProfile = () => {
  const [editProfileMutation, { loading }] = useMutation(EditProfileDocument)

  const handleEditProfile = useCallback(
    async (input: EditProfileRequest) => {
      await editProfileMutation({
        variables: {
          input,
        },
      })
    },
    [editProfileMutation],
  )

  return { editProfile: handleEditProfile, loading }
}
