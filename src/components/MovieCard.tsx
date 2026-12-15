import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { Movie } from '../types'
import Poster from './Poster'

interface MovieCardProps {
  movie: Movie
  /** Vùng chứa các nút thao tác (sửa, xóa...) do nơi dùng truyền vào */
  actions?: ReactNode
}

export default function MovieCard({ movie, actions }: MovieCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <Link
        to={`/item/${movie.id}`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark"
      >
        <Poster movie={movie} />
        <div className="p-3">
          <h2 className="text-lg font-semibold text-slate-900">{movie.title}</h2>
          <p className="mt-1 text-sm text-slate-700">
            {movie.year} · {movie.genres.join(', ')}
          </p>
          <p className="mt-1 text-sm font-medium text-brand-dark">Điểm: {movie.rating.toFixed(1)}/10</p>
        </div>
      </Link>
      {actions ? <div className="mt-auto flex gap-2 border-t border-slate-200 p-3">{actions}</div> : null}
    </article>
  )
}
