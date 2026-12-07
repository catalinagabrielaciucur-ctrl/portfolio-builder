import { useEffect, useReducer } from 'react'
import { PortfolioContext } from './PortfolioContext.js'
import { portfolioReducer } from './portfolioReducer.js'
import { emptyPortfolio } from '../data/defaultPortfolio.js'
import { normalizePortfolio } from '../utils/files.js'

const STORAGE_KEY = 'portfolio-builder:data'

function loadPortfolio() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? normalizePortfolio(JSON.parse(saved)) : emptyPortfolio
  } catch {
    return emptyPortfolio
  }
}

export function PortfolioProvider({ children }) {
  const [portfolio, dispatch] = useReducer(portfolioReducer, undefined, loadPortfolio)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolio))
    } catch (error) {
      // se intampla doar daca storage-ul e plin; poza e limitata la 1 MB tocmai pentru asta
      console.warn('Portofoliul nu a putut fi salvat:', error)
    }
  }, [portfolio])

  const value = { portfolio, dispatch }

  return <PortfolioContext value={value}>{children}</PortfolioContext>
}
