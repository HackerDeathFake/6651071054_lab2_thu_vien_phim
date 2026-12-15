import { createContext } from 'react'
import type { Dispatch } from 'react'
import type { Movie } from '../types'
import type { MoviesAction } from './moviesReducer'

export interface MoviesContextValue {
  movies: Movie[]
  dispatch: Dispatch<MoviesAction>
}

export const MoviesContext = createContext<MoviesContextValue | null>(null)
