import { lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import { PortfolioProvider } from './context/PortfolioProvider.jsx'
import { ThemeSettingsProvider } from './context/ThemeSettingsProvider.jsx'
import Layout from './components/Layout.jsx'

// paginile se incarca separat, la prima vizita (vezi Suspense din Layout)
const HomePage = lazy(() => import('./pages/HomePage.jsx'))
const EditorPage = lazy(() => import('./pages/EditorPage.jsx'))
const PreviewPage = lazy(() => import('./pages/PreviewPage.jsx'))
const SettingsPage = lazy(() => import('./pages/SettingsPage.jsx'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'))

function App() {
  return (
    <ThemeSettingsProvider>
      <PortfolioProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="editor" element={<EditorPage />} />
              <Route path="preview" element={<PreviewPage />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </PortfolioProvider>
    </ThemeSettingsProvider>
  )
}

export default App
