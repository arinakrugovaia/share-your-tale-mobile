export const isValidUrl = (url?: string | null) => {
  if (!url) return false

  try {
    const parsed = new URL(url)

    return (
      (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
      !!parsed.hostname
    )
  } catch {
    return false
  }
}
