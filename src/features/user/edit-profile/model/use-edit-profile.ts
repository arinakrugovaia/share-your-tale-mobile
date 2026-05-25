import { useMutation } from '@apollo/client/react'
import { EditProfileDocument } from '@entities/user/api/mutations/__generated__/edit-profile.mutation.generated'
import { EditProfileRequest } from '@shared/libs/apollo/__generated__/schema-types'
import { useCallback } from 'react'
import { UserFragmentDoc } from '@entities/user/api/fragments/__generated__/user.fragment.generated'

export const useEditProfile = () => {
  const [editProfileMutation, { loading }] = useMutation(EditProfileDocument)

  const handleEditProfile = useCallback(
    async (input: EditProfileRequest) => {
      await editProfileMutation({
        variables: {
          input,
        },

        update(cache, { data }) {
          const updatedUser = data?.userEditProfile.user

          if (!updatedUser) return

          cache.writeFragment({
            id: cache.identify(updatedUser),
            fragment: UserFragmentDoc,
            data: updatedUser,
          })
        },
      })
    },
    [editProfileMutation],
  )

  return { editProfile: handleEditProfile, loading }
}
