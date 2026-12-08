import { useNavigate } from 'react-router'
import { Box, Button } from '@mui/material'
import EditOutlined from '@mui/icons-material/EditOutlined'
import PrintOutlined from '@mui/icons-material/PrintOutlined'
import { usePortfolio } from '../hooks/usePortfolio.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { isPortfolioEmpty } from '../utils/portfolioStats.js'
import PageHeader from '../components/PageHeader.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PortfolioView from '../components/preview/PortfolioView.jsx'

function PreviewPage() {
  const { portfolio } = usePortfolio()
  useDocumentTitle(portfolio.profile.fullName || 'Previzualizare')
  const navigate = useNavigate()

  if (isPortfolioEmpty(portfolio)) {
    return (
      <Box>
        <PageHeader title="Previzualizare" />
        <EmptyState
          title="Portofoliul este gol"
          text="Adaugă câteva informații în editor ca să vezi cum arată pagina."
          action={
            <Button variant="contained" onClick={() => navigate('/editor')}>
              Mergi la editor
            </Button>
          }
        />
      </Box>
    )
  }

  return (
    <Box>
      <Box className="no-print">
        <PageHeader
          title="Previzualizare"
          subtitle="Așa va arăta portofoliul tău."
          actions={
            <>
              <Button variant="outlined" startIcon={<EditOutlined />} onClick={() => navigate('/editor')}>
                Înapoi la editor
              </Button>
              <Button variant="contained" startIcon={<PrintOutlined />} onClick={() => window.print()}>
                Printează / PDF
              </Button>
            </>
          }
        />
      </Box>
      <Box sx={{ maxWidth: '960px', mx: 'auto' }}>
        <PortfolioView portfolio={portfolio} />
      </Box>
    </Box>
  )
}

export default PreviewPage
