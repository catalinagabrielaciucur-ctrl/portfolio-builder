import { Suspense, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router'
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import PageLoader from './PageLoader.jsx'
import { fadeUp } from '../theme/animations.js'

const navItems = [
  { to: '/', label: 'Acasă' },
  { to: '/editor', label: 'Editor' },
  { to: '/preview', label: 'Previzualizare' },
  { to: '/settings', label: 'Temă & date' },
]

function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        className="no-print"
        sx={{ bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider' }}
      >
        <Toolbar sx={{ gap: '8px' }}>
          <IconButton
            color="inherit"
            edge="start"
            aria-label="Deschide meniul"
            onClick={() => setMenuOpen(true)}
            sx={{ display: { xs: 'inline-flex', md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px', flexGrow: 1 }}>
            <Box
              sx={{
                width: '28px',
                height: '28px',
                borderRadius: '8px',
                bgcolor: 'primary.main',
                color: '#ffffff',
                display: 'grid',
                placeItems: 'center',
                fontWeight: 700,
                fontSize: '15px',
              }}
              aria-hidden="true"
            >
              P
            </Box>
            <Typography variant="h6" component="span" sx={{ fontWeight: 700 }}>
              Portfolio Builder
            </Typography>
          </Box>

          <Box component="nav" aria-label="Navigare principală" sx={{ display: { xs: 'none', md: 'flex' }, gap: '4px' }}>
            {navItems.map(item => (
              <Button
                key={item.to}
                component={NavLink}
                to={item.to}
                end={item.to === '/'}
                color="inherit"
                sx={{
                  color: 'text.secondary',
                  '&:hover': { color: 'text.primary' },
                  '&.active': { color: 'primary.main', bgcolor: 'action.selected' },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer open={menuOpen} onClose={() => setMenuOpen(false)}>
        <Box component="nav" aria-label="Navigare principală" sx={{ width: '240px' }}>
          <Typography variant="h6" component="p" sx={{ p: '16px' }}>
            Portfolio Builder
          </Typography>
          <List>
            {navItems.map(item => (
              <ListItemButton
                key={item.to}
                component={NavLink}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMenuOpen(false)}
                sx={{ '&.active': { color: 'primary.main', bgcolor: 'action.selected' } }}
              >
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>

      <Container component="main" maxWidth="lg" sx={{ flexGrow: 1, py: '24px' }}>
        <Suspense fallback={<PageLoader />}>
          {/* key-ul reporneste animatia la fiecare schimbare de pagina */}
          <Box key={location.pathname} sx={{ animation: `${fadeUp} 350ms ease-out backwards` }}>
            <Outlet />
          </Box>
        </Suspense>
      </Container>

      <Box component="footer" className="no-print" sx={{ py: '16px', textAlign: 'center', color: 'text.secondary' }}>
        <Typography variant="caption">Datele se salvează automat în acest browser.</Typography>
      </Box>
    </Box>
  )
}

export default Layout
