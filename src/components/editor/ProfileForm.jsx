import { useState } from 'react'
import { Alert, Avatar, Box, Button, Stack, TextField, Typography } from '@mui/material'
import PhotoCamera from '@mui/icons-material/PhotoCamera'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { validateProfile } from '../../utils/validation.js'
import { readImageFile } from '../../utils/files.js'

const fields = [
  { name: 'fullName', label: 'Nume complet', required: true, autoComplete: 'name' },
  { name: 'headline', label: 'Titlu scurt (ex: Student anul III, Informatică)' },
  { name: 'email', label: 'Email', required: true, type: 'email', autoComplete: 'email', half: true },
  { name: 'phone', label: 'Telefon', type: 'tel', autoComplete: 'tel', half: true },
  { name: 'location', label: 'Oraș' },
]

function ProfileForm() {
  const { portfolio, dispatch } = usePortfolio()
  const { profile } = portfolio
  const [touched, setTouched] = useState({})
  const [avatarError, setAvatarError] = useState('')

  const errors = validateProfile(profile)

  function handleChange(event) {
    dispatch({ type: 'UPDATE_PROFILE', field: event.target.name, value: event.target.value })
  }

  function handleBlur(event) {
    setTouched(prev => ({ ...prev, [event.target.name]: true }))
  }

  async function handleAvatarChange(event) {
    const file = event.target.files[0]
    event.target.value = ''
    if (!file) return

    try {
      const dataUrl = await readImageFile(file)
      dispatch({ type: 'UPDATE_PROFILE', field: 'avatar', value: dataUrl })
      setAvatarError('')
    } catch (error) {
      setAvatarError(error.message)
    }
  }

  function showError(name) {
    return Boolean(touched[name] && errors[name])
  }

  return (
    <Box component="form" noValidate onSubmit={event => event.preventDefault()}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing="16px" sx={{ alignItems: 'center', mb: '24px' }}>
        <Avatar src={profile.avatar || undefined} alt="" sx={{ width: '88px', height: '88px', fontSize: '32px' }}>
          {profile.fullName.trim().charAt(0).toUpperCase() || '?'}
        </Avatar>
        <Stack direction="row" spacing="8px">
          <Button component="label" variant="outlined" startIcon={<PhotoCamera />}>
            Alege poza
            <input hidden type="file" accept="image/*" onChange={handleAvatarChange} />
          </Button>
          {profile.avatar && (
            <Button color="error" onClick={() => dispatch({ type: 'UPDATE_PROFILE', field: 'avatar', value: '' })}>
              Șterge poza
            </Button>
          )}
        </Stack>
      </Stack>

      {avatarError && (
        <Alert severity="error" sx={{ mb: '16px' }} onClose={() => setAvatarError('')}>
          {avatarError}
        </Alert>
      )}

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: '16px' }}>
        {fields.map(field => (
          <TextField
            key={field.name}
            name={field.name}
            label={field.label}
            type={field.type ?? 'text'}
            required={field.required}
            autoComplete={field.autoComplete}
            value={profile[field.name]}
            onChange={handleChange}
            onBlur={handleBlur}
            error={showError(field.name)}
            helperText={showError(field.name) ? errors[field.name] : ' '}
            sx={{ gridColumn: field.half ? 'auto' : '1 / -1' }}
          />
        ))}

        <TextField
          name="about"
          label="Despre mine"
          multiline
          minRows={4}
          value={profile.about}
          onChange={handleChange}
          onBlur={handleBlur}
          error={Boolean(errors.about)}
          helperText={errors.about ?? `${profile.about.length}/600 caractere`}
          slotProps={{ htmlInput: { maxLength: 600 } }}
          sx={{ gridColumn: '1 / -1' }}
        />
      </Box>

      <Typography variant="caption" color="text.secondary">
        Câmpurile marcate cu * sunt obligatorii. Modificările apar imediat în previzualizare.
      </Typography>
    </Box>
  )
}

export default ProfileForm
