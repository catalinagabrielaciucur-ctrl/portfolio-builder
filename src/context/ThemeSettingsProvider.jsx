import { useMemo } from 'react'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { ThemeSettingsContext } from './ThemeSettingsContext.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { buildTheme } from '../theme/buildTheme.js'
import { defaultThemeSettings } from '../theme/themeOptions.js'
import { normalizeThemeSettings } from '../utils/files.js'

export function ThemeSettingsProvider({ children }) {
  const [storedSettings, setSettings] = useLocalStorage('portfolio-builder:theme', defaultThemeSettings)
  const settings = useMemo(() => normalizeThemeSettings(storedSettings), [storedSettings])
  const theme = useMemo(() => buildTheme(settings), [settings])

  function updateSetting(name, value) {
    setSettings(prev => ({ ...prev, [name]: value }))
  }

  const value = { settings, updateSetting, setSettings }

  return (
    <ThemeSettingsContext value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeSettingsContext>
  )
}
