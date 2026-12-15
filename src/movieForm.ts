import type { Movie } from './types'

export interface MovieFormValues {
  title: string
  year: string
  genres: string
  director: string
  duration: string
  rating: string
  cast: string
  description: string
}

export type MovieFormErrors = Partial<Record<keyof MovieFormValues, string>>

/** Dữ liệu phim người dùng nhập (chưa có id và màu ảnh minh họa) */
export type MovieInput = Omit<Movie, 'id' | 'hue'>

export const EMPTY_FORM: MovieFormValues = {
  title: '',
  year: '',
  genres: '',
  director: '',
  duration: '',
  rating: '',
  cast: '',
  description: '',
}

export function movieToFormValues(movie: Movie): MovieFormValues {
  return {
    title: movie.title,
    year: String(movie.year),
    genres: movie.genres.join(', '),
    director: movie.director,
    duration: String(movie.duration),
    rating: String(movie.rating),
    cast: movie.cast.join(', '),
    description: movie.description,
  }
}

function splitList(text: string): string[] {
  return text
    .split(',')
    .map((part) => part.trim())
    .filter((part) => part.length > 0)
}

export function hueFromTitle(title: string): number {
  let sum = 0
  for (const char of title) sum += char.charCodeAt(0)
  return sum % 360
}

export function validateMovieForm(values: MovieFormValues): {
  errors: MovieFormErrors
  input: MovieInput | null
} {
  const errors: MovieFormErrors = {}
  const maxYear = new Date().getFullYear() + 5

  const title = values.title.trim()
  if (!title) errors.title = 'Vui lòng nhập tên phim.'
  else if (title.length > 100) errors.title = 'Tên phim tối đa 100 ký tự.'

  const year = Number(values.year)
  if (!values.year.trim()) errors.year = 'Vui lòng nhập năm phát hành.'
  else if (!Number.isInteger(year) || year < 1888 || year > maxYear)
    errors.year = `Năm phải là số nguyên từ 1888 đến ${maxYear}.`

  const genres = splitList(values.genres)
  if (genres.length === 0) errors.genres = 'Nhập ít nhất một thể loại, cách nhau bằng dấu phẩy.'

  const director = values.director.trim()
  if (!director) errors.director = 'Vui lòng nhập tên đạo diễn.'

  const duration = Number(values.duration)
  if (!values.duration.trim()) errors.duration = 'Vui lòng nhập thời lượng.'
  else if (!Number.isInteger(duration) || duration < 1 || duration > 600)
    errors.duration = 'Thời lượng phải là số nguyên từ 1 đến 600 phút.'

  const rating = Number(values.rating)
  if (!values.rating.trim()) errors.rating = 'Vui lòng nhập điểm đánh giá.'
  else if (Number.isNaN(rating) || rating < 0 || rating > 10)
    errors.rating = 'Điểm phải nằm trong khoảng 0 đến 10.'

  const cast = splitList(values.cast)
  if (cast.length === 0) errors.cast = 'Nhập ít nhất một diễn viên, cách nhau bằng dấu phẩy.'

  const description = values.description.trim()
  if (!description) errors.description = 'Vui lòng nhập mô tả.'
  else if (description.length > 600) errors.description = 'Mô tả tối đa 600 ký tự.'

  if (Object.keys(errors).length > 0) return { errors, input: null }

  return {
    errors,
    input: { title, year, genres, director, duration, rating, description, cast },
  }
}
