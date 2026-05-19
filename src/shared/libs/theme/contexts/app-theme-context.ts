import { createContext } from 'react'
import { AppProvidedValue } from '../types'

export const AppThemeContext = createContext<AppProvidedValue | null>(null)
