import { ReactNode } from 'react'
import { useFonts } from 'expo-font'

type FontsProviderProps = {
  children: ReactNode
}

export function FontsProvider({ children }: FontsProviderProps) {
  const [loaded] = useFonts({
    'Outfit-Regular': require('@shared/assets/fonts/outfit/Outfit-Regular.ttf'),
    'Outfit-Medium': require('@shared/assets/fonts/outfit/Outfit-Medium.ttf'),
    'Outfit-Semibold': require('@shared/assets/fonts/outfit/Outfit-SemiBold.ttf'),
    'Nokwy-Regular': require('@shared/assets/fonts/nokwy/Nokwy-Regular.ttf'),
  })

  if (!loaded) return null

  return children
}
