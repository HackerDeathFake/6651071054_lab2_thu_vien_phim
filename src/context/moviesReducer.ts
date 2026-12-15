import { arrayMove } from '@dnd-kit/sortable'
import type { Movie } from '../types'

export type MoviesAction =
  | { type: 'add'; movie: Movie }
  | { type: 'update'; movie: Movie }
  | { type: 'delete'; id: number }
  | { type: 'reorder'; activeId: number; overId: number }

export function moviesReducer(state: Movie[], action: MoviesAction): Movie[] {
  switch (action.type) {
    case 'add':
      return [...state, action.movie]
    case 'update':
      return state.map((m) => (m.id === action.movie.id ? action.movie : m))
    case 'delete':
      return state.filter((m) => m.id !== action.id)
    case 'reorder': {
      const from = state.findIndex((m) => m.id === action.activeId)
      const to = state.findIndex((m) => m.id === action.overId)
      if (from < 0 || to < 0 || from === to) return state
      return arrayMove(state, from, to)
    }
    default:
      return state
  }
}
