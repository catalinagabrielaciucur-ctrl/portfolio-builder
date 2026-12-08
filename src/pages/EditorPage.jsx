import { useSearchParams, Link as RouterLink } from 'react-router'
import { Box, Button, Paper, Tab, Tabs, Typography } from '@mui/material'
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined'
import { usePortfolio } from '../hooks/usePortfolio.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import PageHeader from '../components/PageHeader.jsx'
import ProfileForm from '../components/editor/ProfileForm.jsx'
import SkillsForm from '../components/editor/SkillsForm.jsx'
import SectionEditor from '../components/editor/SectionEditor.jsx'
import PortfolioView from '../components/preview/PortfolioView.jsx'

const tabs = [
  { id: 'profile', label: 'Profil' },
  { id: 'experience', label: 'Experiență' },
  { id: 'projects', label: 'Proiecte' },
  { id: 'education', label: 'Educație' },
  { id: 'skills', label: 'Abilități' },
  { id: 'links', label: 'Linkuri' },
]

function EditorPage() {
  useDocumentTitle('Editor')
  const { portfolio } = usePortfolio()
  const [searchParams, setSearchParams] = useSearchParams()

  // tab-ul activ sta in URL, ca sa poata fi deschis direct (ex: /editor?tab=projects)
  const requested = searchParams.get('tab')
  const activeTab = tabs.some(tab => tab.id === requested) ? requested : 'profile'

  function changeTab(event, value) {
    setSearchParams({ tab: value }, { replace: true })
  }

  return (
    <Box>
      <PageHeader
        title="Editor"
        subtitle="Completează secțiunile. Previzualizarea se schimbă pe loc."
        actions={
          <Button
            component={RouterLink}
            to="/preview"
            variant="outlined"
            startIcon={<VisibilityOutlined />}
            sx={{ display: { md: 'none' } }}
          >
            Vezi previzualizarea
          </Button>
        }
      />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) minmax(0, 1fr)' },
          gap: '24px',
          alignItems: 'start',
        }}
      >
        <Paper variant="outlined">
          <Tabs
            value={activeTab}
            onChange={changeTab}
            variant="scrollable"
            scrollButtons="auto"
            aria-label="Secțiuni editor"
            sx={{ borderBottom: '1px solid', borderColor: 'divider' }}
          >
            {tabs.map(tab => (
              <Tab key={tab.id} value={tab.id} label={tab.label} id={`tab-${tab.id}`} aria-controls="editor-panel" />
            ))}
          </Tabs>

          <Box id="editor-panel" role="tabpanel" aria-labelledby={`tab-${activeTab}`} sx={{ p: '24px' }}>
            {activeTab === 'profile' && <ProfileForm />}
            {activeTab === 'skills' && <SkillsForm />}
            {activeTab !== 'profile' && activeTab !== 'skills' && (
              <SectionEditor key={activeTab} section={activeTab} />
            )}
          </Box>
        </Paper>

        <Box
          component="aside"
          aria-label="Previzualizare live"
          sx={{
            display: { xs: 'none', md: 'block' },
            position: 'sticky',
            top: '88px',
            maxHeight: '780px',
            overflowY: 'auto',
          }}
        >
          <Typography variant="overline" color="text.secondary">
            Previzualizare live
          </Typography>
          <PortfolioView portfolio={portfolio} compact />
        </Box>
      </Box>
    </Box>
  )
}

export default EditorPage
