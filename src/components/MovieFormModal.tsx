import { useState } from 'react'
import type { FormEvent } from 'react'
import { EMPTY_FORM, movieToFormValues, validateMovieForm } from '../movieForm'
import type { MovieFormErrors, MovieFormValues, MovieInput } from '../movieForm'
import type { Movie } from '../types'
import Modal from './Modal'

interface MovieFormModalProps {
  /** Có giá trị: chế độ sửa. Không có: chế độ thêm mới. */
  movie?: Movie
  onSubmit: (input: MovieInput) => void
  onClose: () => void
}

interface FieldDef {
  name: keyof MovieFormValues
  label: string
  type?: 'text' | 'number'
  hint?: string
  multiline?: boolean
}

const FIELDS: FieldDef[] = [
  { name: 'title', label: 'Tên phim' },
  { name: 'year', label: 'Năm phát hành', type: 'number' },
  { name: 'genres', label: 'Thể loại', hint: 'Cách nhau bằng dấu phẩy' },
  { name: 'director', label: 'Đạo diễn' },
  { name: 'duration', label: 'Thời lượng (phút)', type: 'number' },
  { name: 'rating', label: 'Điểm (0-10)', type: 'number' },
  { name: 'cast', label: 'Diễn viên', hint: 'Cách nhau bằng dấu phẩy' },
  { name: 'description', label: 'Mô tả', multiline: true },
]

export default function MovieFormModal({ movie, onSubmit, onClose }: MovieFormModalProps) {
  const [values, setValues] = useState<MovieFormValues>(movie ? movieToFormValues(movie) : EMPTY_FORM)
  const [errors, setErrors] = useState<MovieFormErrors>({})

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const result = validateMovieForm(values)
    setErrors(result.errors)
    if (result.input) onSubmit(result.input)
  }

  const inputClass =
    'mt-1 w-full rounded border border-slate-400 px-3 py-2 text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark'

  return (
    <Modal title={movie ? 'Sửa phim' : 'Thêm phim mới'} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        {FIELDS.map((field, index) => {
          const id = `movie-${field.name}`
          const error = errors[field.name]
          const describedBy = [error ? `${id}-error` : '', field.hint ? `${id}-hint` : '']
            .filter(Boolean)
            .join(' ')
          const common = {
            id,
            value: values[field.name],
            onChange: (event: { target: { value: string } }) =>
              setValues((current) => ({ ...current, [field.name]: event.target.value })),
            'aria-invalid': error ? true : undefined,
            'aria-describedby': describedBy || undefined,
            className: inputClass,
          }
          return (
            <div key={field.name}>
              <label htmlFor={id} className="block text-sm font-medium text-slate-900">
                {field.label}
              </label>
              {field.multiline ? (
                <textarea rows={4} {...common} />
              ) : (
                <input
                  type={field.type ?? 'text'}
                  step={field.name === 'rating' ? '0.1' : undefined}
                  data-autofocus={index === 0 ? '' : undefined}
                  {...common}
                />
              )}
              {field.hint ? (
                <p id={`${id}-hint`} className="mt-1 text-xs text-slate-700">
                  {field.hint}
                </p>
              ) : null}
              {error ? (
                <p id={`${id}-error`} className="mt-1 text-sm text-red-700">
                  {error}
                </p>
              ) : null}
            </div>
          )
        })}

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-slate-400 px-4 py-2 text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark"
          >
            Hủy
          </button>
          <button
            type="submit"
            className="rounded bg-brand-dark px-4 py-2 font-medium text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-2"
          >
            {movie ? 'Lưu thay đổi' : 'Thêm phim'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
