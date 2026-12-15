import { useContext } from 'react'
import { MoviesContext } from './moviesContext'
import type { MoviesContextValue } from './moviesContext'

export function useMovies(): MoviesContextValue {
  const value = useContext(MoviesContext)
  if (!value) throw new Error('useMovies phải được dùng bên trong <MoviesProvider>')
  return value
}
