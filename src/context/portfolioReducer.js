import { emptyPortfolio } from '../data/defaultPortfolio.js'

export function portfolioReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_PROFILE':
      return { ...state, profile: { ...state.profile, [action.field]: action.value } }

    case 'ADD_ITEM':
      return { ...state, [action.section]: [...state[action.section], action.item] }

    case 'UPDATE_ITEM':
      return {
        ...state,
        [action.section]: state[action.section].map(item =>
          item.id === action.item.id ? action.item : item,
        ),
      }

    case 'DELETE_ITEM':
      return {
        ...state,
        [action.section]: state[action.section].filter(item => item.id !== action.id),
      }

    case 'MOVE_ITEM': {
      const list = [...state[action.section]]
      const index = list.findIndex(item => item.id === action.id)
      const target = index + action.direction
      if (index === -1 || target < 0 || target >= list.length) return state

      const moved = list[index]
      list[index] = list[target]
      list[target] = moved
      return { ...state, [action.section]: list }
    }

    case 'LOAD':
      return action.portfolio

    case 'RESET':
      return emptyPortfolio

    default:
      throw new Error(`Acțiune necunoscută: ${action.type}`)
  }
}
