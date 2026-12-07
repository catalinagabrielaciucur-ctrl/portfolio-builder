import { useContext } from 'react'
import { PortfolioContext } from '../context/PortfolioContext.js'

export function usePortfolio() {
  const context = useContext(PortfolioContext)
  if (!context) throw new Error('usePortfolio trebuie folosit în interiorul PortfolioProvider')
  return context
}
