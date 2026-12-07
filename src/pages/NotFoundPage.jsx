import { useLocation, useNavigate } from 'react-router'
import { Box, Button, Stack, Typography } from '@mui/material'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

function NotFoundPage() {
  useDocumentTitle('Pagina nu există')
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <Box sx={{ textAlign: 'center', py: '64px' }}>
      <Typography variant="h1" component="p" color="primary" sx={{ fontSize: '72px', lineHeight: '80px' }}>
        404
      </Typography>
      <Typography variant="h3" component="h1" sx={{ mb: '8px' }}>
        Pagina nu a fost găsită
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: '24px' }}>
        Adresa <code>{location.pathname}</code> nu există în aplicație.
      </Typography>
      <Stack direction="row" spacing="12px" sx={{ justifyContent: 'center' }}>
        <Button variant="outlined" onClick={() => navigate(-1)}>
          Înapoi
        </Button>
        <Button variant="contained" onClick={() => navigate('/')}>
          Acasă
        </Button>
      </Stack>
    </Box>
  )
}

export default NotFoundPage
