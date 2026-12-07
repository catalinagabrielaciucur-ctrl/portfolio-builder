import { Box, CircularProgress } from '@mui/material'

function PageLoader() {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', py: '64px' }}>
      <CircularProgress aria-label="Se încarcă pagina" />
    </Box>
  )
}

export default PageLoader
