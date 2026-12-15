import { useState } from 'react'
import ConfirmDeleteModal from '../components/ConfirmDeleteModal'
import MovieFormModal from '../components/MovieFormModal'
import MovieGrid from '../components/MovieGrid'
import { useMovies } from '../context/useMovies'
import { useToast } from '../context/useToast'
import { hueFromTitle } from '../movieForm'
import type { MovieInput } from '../movieForm'
import type { Movie } from '../types'

type FormMode = { kind: 'add' } | { kind: 'edit'; movie: Movie }

export default function ListPage() {
  const { movies, dispatch } = useMovies()
  const { showToast } = useToast()
  const [formMode, setFormMode] = useState<FormMode | null>(null)
  const [deleting, setDeleting] = useState<Movie | null>(null)

  const handleSubmit = (input: MovieInput) => {
    if (formMode?.kind === 'edit') {
      dispatch({ type: 'update', movie: { ...formMode.movie, ...input } })
      showToast(`Đã cập nhật phim "${input.title}".`)
    } else {
      const id = Math.max(0, ...movies.map((m) => m.id)) + 1
      dispatch({ type: 'add', movie: { id, hue: hueFromTitle(input.title), ...input } })
      showToast(`Đã thêm phim "${input.title}".`)
    }
    setFormMode(null)
  }

  const handleConfirmDelete = () => {
    if (!deleting) return
    dispatch({ type: 'delete', id: deleting.id })
    showToast(`Đã xóa phim "${deleting.title}".`)
    setDeleting(null)
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Danh sách phim</h1>
          <p className="mt-1 text-slate-700">Hiện có {movies.length} phim trong thư viện.</p>
        </div>
        <button
          type="button"
          onClick={() => setFormMode({ kind: 'add' })}
          className="rounded bg-brand-dark px-4 py-2 font-medium text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-2"
        >
          + Thêm phim
        </button>
      </div>

      <MovieGrid
        movies={movies}
        onEdit={(movie) => setFormMode({ kind: 'edit', movie })}
        onDelete={setDeleting}
      />

      {formMode ? (
        <MovieFormModal
          movie={formMode.kind === 'edit' ? formMode.movie : undefined}
          onSubmit={handleSubmit}
          onClose={() => setFormMode(null)}
        />
      ) : null}

      {deleting ? (
        <ConfirmDeleteModal
          movie={deleting}
          onConfirm={handleConfirmDelete}
          onClose={() => setDeleting(null)}
        />
      ) : null}
    </main>
  )
}
