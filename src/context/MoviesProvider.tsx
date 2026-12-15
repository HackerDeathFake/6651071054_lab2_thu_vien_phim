import { useEffect, useReducer } from 'react'
import type { ReactNode } from 'react'
import seed from '../data/data.json'
import type { Movie } from '../types'
import { MoviesContext } from './moviesContext'
import { moviesReducer } from './moviesReducer'

const STORAGE_KEY = 'movie-library-v3'

function loadInitialMovies(): Movie[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed: unknown = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed as Movie[]
    }
  } catch {
    // dữ liệu lưu bị hỏng hoặc localStorage không dùng được: quay về dữ liệu mẫu
  }
  return seed as Movie[]
}

export function MoviesProvider({ children }: { children: ReactNode }) {
  const [movies, dispatch] = useReducer(moviesReducer, undefined, loadInitialMovies)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(movies))
    } catch {
      // bỏ qua nếu không ghi được
    }
  }, [movies])

  return <MoviesContext.Provider value={{ movies, dispatch }}>{children}</MoviesContext.Provider>
}
