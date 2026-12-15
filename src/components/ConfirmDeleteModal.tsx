import type { Movie } from '../types'
import Modal from './Modal'

interface ConfirmDeleteModalProps {
  movie: Movie
  onConfirm: () => void
  onClose: () => void
}

export default function ConfirmDeleteModal({ movie, onConfirm, onClose }: ConfirmDeleteModalProps) {
  return (
    <Modal title="Xóa phim" onClose={onClose}>
      <p className="text-slate-800">
        Bạn có chắc muốn xóa phim <strong>{movie.title}</strong> khỏi thư viện?
      </p>
      <div className="mt-5 flex justify-end gap-2">
        <button
          type="button"
          data-autofocus=""
          onClick={onClose}
          className="rounded border border-slate-400 px-4 py-2 text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark"
        >
          Hủy
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="rounded bg-red-700 px-4 py-2 font-medium text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
        >
          Xóa
        </button>
      </div>
    </Modal>
  )
}
