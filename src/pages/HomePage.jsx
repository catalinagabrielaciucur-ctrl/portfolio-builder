import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Box, Button, LinearProgress, Paper, Stack, Typography } from '@mui/material'
import EditOutlined from '@mui/icons-material/EditOutlined'
import AutoStoriesOutlined from '@mui/icons-material/AutoStoriesOutlined'
import { usePortfolio } from '../hooks/usePortfolio.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { samplePortfolio } from '../data/defaultPortfolio.js'
import { getCompletion, isPortfolioEmpty } from '../utils/portfolioStats.js'
import ConfirmDialog from '../components/ConfirmDialog.jsx'

function HomePage() {
  useDocumentTitle('Acasă')
  const navigate = useNavigate()
  const { portfolio, dispatch } = usePortfolio()
  const [confirmOpen, setConfirmOpen] = useState(false)

  const isEmpty = isPortfolioEmpty(portfolio)
  const completion = getCompletion(portfolio)

  const stats = [
    { label: 'Experiență', value: portfolio.experience.length, tab: 'experience' },
    { label: 'Proiecte', value: portfolio.projects.length, tab: 'projects' },
    { label: 'Studii', value: portfolio.education.length, tab: 'education' },
    { label: 'Abilități', value: portfolio.skills.length, tab: 'skills' },
    { label: 'Linkuri', value: portfolio.links.length, tab: 'links' },
  ]

  function loadSample() {
    dispatch({ type: 'LOAD', portfolio: samplePortfolio })
    setConfirmOpen(false)
    navigate('/preview')
  }

  return (
    <Box>
      <Paper variant="outlined" sx={{ p: { xs: '24px', md: '48px' }, mb: '24px' }}>
        <Typography variant="h1" sx={{ mb: '12px' }}>
          Portofoliul tău de student, într-un singur loc
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: '24px', maxWidth: '640px' }}>
          Completează profilul, experiența, proiectele, studiile și abilitățile, iar pagina de portofoliu se
          actualizează pe loc. Alege culorile și fontul, apoi salvează totul într-un fișier JSON.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing="12px">
          <Button variant="contained" size="large" startIcon={<EditOutlined />} onClick={() => navigate('/editor')}>
            {isEmpty ? 'Începe editarea' : 'Continuă editarea'}
          </Button>
          <Button
            variant="outlined"
            size="large"
            startIcon={<AutoStoriesOutlined />}
            onClick={() => (isEmpty ? loadSample() : setConfirmOpen(true))}
          >
            Încarcă un exemplu
          </Button>
        </Stack>
      </Paper>

      <Paper variant="outlined" sx={{ p: '24px' }}>
        <Typography variant="h4" component="h2" sx={{ mb: '8px' }}>
          Cât de complet e portofoliul
        </Typography>
        <Stack direction="row" spacing="12px" sx={{ alignItems: 'center', mb: '24px' }}>
          <LinearProgress
            variant="determinate"
            value={completion}
            aria-label="Progres portofoliu"
            sx={{ flexGrow: 1, height: '10px', borderRadius: '5px' }}
          />
          <Typography variant="subtitle2" component="span">
            {completion}%
          </Typography>
        </Stack>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(3, 1fr)', md: 'repeat(5, 1fr)' }, gap: '12px' }}>
          {stats.map(stat => (
            <Button
              key={stat.label}
              variant="outlined"
              onClick={() => navigate(`/editor?tab=${stat.tab}`)}
              sx={{ flexDirection: 'column', py: '16px' }}
            >
              <Typography variant="h3" component="span">
                {stat.value}
              </Typography>
              <Typography variant="body2" component="span">
                {stat.label}
              </Typography>
            </Button>
          ))}
        </Box>
      </Paper>

      <ConfirmDialog
        open={confirmOpen}
        title="Înlocuiești datele?"
        text="Exemplul va înlocui ce ai completat până acum. Dacă vrei să le păstrezi, exportă-le întâi din pagina Temă & date."
        confirmLabel="Încarcă exemplul"
        danger
        onConfirm={loadSample}
        onClose={() => setConfirmOpen(false)}
      />
    </Box>
  )
}

export default HomePage
