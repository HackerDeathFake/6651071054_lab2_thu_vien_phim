import { Link, useParams } from 'react-router-dom'
import Poster from '../components/Poster'
import { useMovies } from '../context/useMovies'

export default function DetailPage() {
  const { id } = useParams<{ id: string }>()
  const { movies } = useMovies()
  const movie = movies.find((m) => String(m.id) === id)

  if (!movie) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-6">
        <h1 className="text-2xl font-bold text-slate-900">Không tìm thấy phim</h1>
        <p className="mt-2 text-slate-700">Phim này không tồn tại hoặc đã bị xóa.</p>
        <Link to="/" className="mt-4 inline-block font-medium text-brand-dark underline">
          Quay về danh sách
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-6">
      <Link to="/" className="font-medium text-brand-dark underline">
        ← Quay về danh sách
      </Link>

      <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div className="sm:col-span-1">
          <Poster movie={movie} className="rounded-lg" />
        </div>
        <div className="sm:col-span-2">
          <h1 className="text-3xl font-bold text-slate-900">{movie.title}</h1>
          <p className="mt-1 text-slate-700">
            {movie.year} · {movie.duration} phút · {movie.genres.join(', ')}
          </p>
          <p className="mt-2 text-lg font-semibold text-brand-dark">Điểm: {movie.rating.toFixed(1)}/10</p>
          <p className="mt-4 text-slate-800">{movie.description}</p>
          <dl className="mt-4 space-y-2 text-slate-800">
            <div>
              <dt className="inline font-semibold">Đạo diễn: </dt>
              <dd className="inline">{movie.director}</dd>
            </div>
            <div>
              <dt className="inline font-semibold">Diễn viên: </dt>
              <dd className="inline">{movie.cast.join(', ')}</dd>
            </div>
          </dl>
        </div>
      </div>
    </main>
  )
}
