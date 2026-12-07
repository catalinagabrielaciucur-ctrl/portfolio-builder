import { useContext } from 'react'
import { ThemeSettingsContext } from '../context/ThemeSettingsContext.js'

export function useThemeSettings() {
  const context = useContext(ThemeSettingsContext)
  if (!context) throw new Error('useThemeSettings trebuie folosit în interiorul ThemeSettingsProvider')
  return context
}
