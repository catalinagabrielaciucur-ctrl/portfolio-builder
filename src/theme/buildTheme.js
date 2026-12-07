import { createTheme } from '@mui/material/styles'
import { colorOptions, fontOptions } from './themeOptions.js'

export function buildTheme(settings) {
  const color = colorOptions.find(option => option.id === settings.color) ?? colorOptions[0]
  const font = fontOptions.find(option => option.id === settings.font) ?? fontOptions[0]
  const isLight = settings.mode !== 'dark'

  return createTheme({
    palette: {
      mode: isLight ? 'light' : 'dark',
      primary: { main: color.main },
      background: isLight ? { default: '#f4f5f7', paper: '#ffffff' } : { default: '#121418', paper: '#1c1f24' },
    },
    shape: { borderRadius: 8 },
    // Dimensiunile textului sunt in px, nu in rem
    typography: {
      fontFamily: font.family,
      fontSize: 14,
      htmlFontSize: 16,
      h1: { fontSize: '36px', lineHeight: '44px', fontWeight: 700 },
      h2: { fontSize: '30px', lineHeight: '38px', fontWeight: 700 },
      h3: { fontSize: '24px', lineHeight: '32px', fontWeight: 700 },
      h4: { fontSize: '20px', lineHeight: '28px', fontWeight: 600 },
      h5: { fontSize: '18px', lineHeight: '26px', fontWeight: 600 },
      h6: { fontSize: '16px', lineHeight: '24px', fontWeight: 600 },
      subtitle1: { fontSize: '16px', lineHeight: '24px' },
      subtitle2: { fontSize: '14px', lineHeight: '22px', fontWeight: 600 },
      body1: { fontSize: '16px', lineHeight: '24px' },
      body2: { fontSize: '14px', lineHeight: '22px' },
      button: { fontSize: '14px', lineHeight: '24px', fontWeight: 600, textTransform: 'none' },
      caption: { fontSize: '12px', lineHeight: '18px' },
      overline: { fontSize: '12px', lineHeight: '20px', letterSpacing: '1px' },
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
      },
      MuiAppBar: {
        defaultProps: { enableColorOnDark: true },
      },
      MuiTextField: {
        defaultProps: { size: 'small', fullWidth: true },
      },
    },
  })
}
