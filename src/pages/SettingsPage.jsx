import { useState } from 'react'
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  FormControl,
  FormControlLabel,
  FormLabel,
  Paper,
  Radio,
  RadioGroup,
  Snackbar,
  Stack,
  Switch,
  Typography,
} from '@mui/material'
import FileDownloadOutlined from '@mui/icons-material/FileDownloadOutlined'
import FileUploadOutlined from '@mui/icons-material/FileUploadOutlined'
import DeleteForeverOutlined from '@mui/icons-material/DeleteForeverOutlined'
import { usePortfolio } from '../hooks/usePortfolio.js'
import { useThemeSettings } from '../hooks/useThemeSettings.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { colorOptions, fontOptions } from '../theme/themeOptions.js'
import { downloadJson, normalizePortfolio, normalizeThemeSettings, readJsonFile } from '../utils/files.js'
import PageHeader from '../components/PageHeader.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'

function SettingsPage() {
  useDocumentTitle('Temă & date')
  const { portfolio, dispatch } = usePortfolio()
  const { settings, updateSetting, setSettings } = useThemeSettings()

  const [importing, setImporting] = useState(false)
  const [importError, setImportError] = useState('')
  const [pendingImport, setPendingImport] = useState(null)
  const [resetOpen, setResetOpen] = useState(false)
  const [message, setMessage] = useState('')

  function exportData() {
    const name = portfolio.profile.fullName.trim().toLowerCase().replace(/\s+/g, '-') || 'portofoliu'
    downloadJson(`${name}.json`, {
      app: 'student-portfolio-builder',
      version: 1,
      exportedAt: new Date().toISOString(),
      theme: settings,
      portfolio,
    })
    setMessage('Fișierul JSON a fost descărcat.')
  }

  async function handleFileChange(event) {
    const file = event.target.files[0]
    // resetam input-ul ca sa se poata alege din nou acelasi fisier
    event.target.value = ''
    if (!file) return

    setImporting(true)
    setImportError('')
    try {
      const data = await readJsonFile(file)
      const source = data.portfolio ?? data
      setPendingImport({
        portfolio: normalizePortfolio(source),
        theme: data.theme ? normalizeThemeSettings(data.theme) : null,
      })
    } catch (error) {
      setImportError(error.message)
    } finally {
      setImporting(false)
    }
  }

  function confirmImport() {
    dispatch({ type: 'LOAD', portfolio: pendingImport.portfolio })
    if (pendingImport.theme) setSettings(pendingImport.theme)
    setPendingImport(null)
    setMessage('Datele au fost importate.')
  }

  function closeMessage(event, reason) {
    // clickaway se declanseaza chiar de click-ul care a deschis mesajul
    if (reason === 'clickaway') return
    setMessage('')
  }

  function confirmReset() {
    dispatch({ type: 'RESET' })
    setResetOpen(false)
    setMessage('Portofoliul a fost golit.')
  }

  return (
    <Box>
      <PageHeader title="Temă & date" subtitle="Alege cum arată portofoliul și gestionează datele salvate." />

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: '24px', alignItems: 'start' }}>
        <Paper variant="outlined" sx={{ p: '24px' }}>
          <Typography variant="h4" component="h2" sx={{ mb: '16px' }}>
            Aspect
          </Typography>

          <FormControl sx={{ mb: '24px', display: 'block' }}>
            <FormLabel id="color-label">Culoare principală</FormLabel>
            <RadioGroup
              row
              aria-labelledby="color-label"
              value={settings.color}
              onChange={event => updateSetting('color', event.target.value)}
            >
              {colorOptions.map(option => (
                <FormControlLabel
                  key={option.id}
                  value={option.id}
                  control={<Radio sx={{ color: option.main, '&.Mui-checked': { color: option.main } }} />}
                  label={
                    <Stack direction="row" spacing="6px" sx={{ alignItems: 'center' }}>
                      <Box sx={{ width: '16px', height: '16px', borderRadius: '8px', bgcolor: option.main }} />
                      <span>{option.label}</span>
                    </Stack>
                  }
                />
              ))}
            </RadioGroup>
          </FormControl>

          <FormControl sx={{ mb: '24px', display: 'block' }}>
            <FormLabel id="font-label">Tipografie</FormLabel>
            <RadioGroup
              aria-labelledby="font-label"
              value={settings.font}
              onChange={event => updateSetting('font', event.target.value)}
            >
              {fontOptions.map(option => (
                <FormControlLabel
                  key={option.id}
                  value={option.id}
                  control={<Radio />}
                  label={
                    <Box component="span" sx={{ fontFamily: option.family }}>
                      {option.label} - Aa Bb Cc 123
                    </Box>
                  }
                />
              ))}
            </RadioGroup>
          </FormControl>

          <FormControlLabel
            control={
              <Switch
                checked={settings.mode === 'dark'}
                onChange={event => updateSetting('mode', event.target.checked ? 'dark' : 'light')}
              />
            }
            label="Mod întunecat"
          />
        </Paper>

        <Paper variant="outlined" sx={{ p: '24px' }}>
          <Typography variant="h4" component="h2" sx={{ mb: '8px' }}>
            Date
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: '16px' }}>
            Datele se păstrează în browser (localStorage). Exportă-le ca JSON dacă vrei să le muți pe alt
            calculator sau să ai o copie de siguranță.
          </Typography>

          <Stack spacing="12px" sx={{ alignItems: 'flex-start' }}>
            <Button variant="contained" startIcon={<FileDownloadOutlined />} onClick={exportData}>
              Exportă JSON
            </Button>

            <Button
              component="label"
              variant="outlined"
              disabled={importing}
              startIcon={importing ? <CircularProgress size="18px" aria-label="Se citește fișierul" /> : <FileUploadOutlined />}
            >
              {importing ? 'Se citește fișierul...' : 'Importă JSON'}
              <input hidden type="file" accept=".json,application/json" onChange={handleFileChange} />
            </Button>

            {importError && (
              <Alert severity="error" onClose={() => setImportError('')} sx={{ alignSelf: 'stretch' }}>
                {importError}
              </Alert>
            )}

            <Button color="error" startIcon={<DeleteForeverOutlined />} onClick={() => setResetOpen(true)}>
              Golește portofoliul
            </Button>
          </Stack>
        </Paper>
      </Box>

      <ConfirmDialog
        open={Boolean(pendingImport)}
        title="Imporți datele?"
        text="Datele din fișier vor înlocui portofoliul curent."
        confirmLabel="Importă"
        onConfirm={confirmImport}
        onClose={() => setPendingImport(null)}
      />

      <ConfirmDialog
        open={resetOpen}
        title="Golești portofoliul?"
        text="Toate informațiile completate vor fi șterse din browser. Tema aleasă rămâne la fel."
        confirmLabel="Golește"
        danger
        onConfirm={confirmReset}
        onClose={() => setResetOpen(false)}
      />

      <Snackbar
        open={Boolean(message)}
        autoHideDuration={3000}
        onClose={closeMessage}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled" onClose={() => setMessage('')}>
          {message}
        </Alert>
      </Snackbar>
    </Box>
  )
}

export default SettingsPage
