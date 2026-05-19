type UserDisplayNameOptions = {
  firstName?: string | null
  lastName?: string | null
  email: string
}

export const getUserDisplayName = ({
  firstName,
  lastName,
  email,
}: UserDisplayNameOptions) => {
  const trimmedFirstName = firstName?.trim()
  const trimmedLastName = lastName?.trim()

  if (trimmedFirstName && trimmedLastName) {
    return `${trimmedFirstName} ${trimmedLastName[0]}.`
  }

  if (trimmedFirstName) {
    return trimmedFirstName
  }

  return email
}
