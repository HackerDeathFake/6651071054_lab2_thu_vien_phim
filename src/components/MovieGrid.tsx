import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import type { Announcements, DragEndEvent, UniqueIdentifier } from '@dnd-kit/core'
import {
  SortableContext,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useMovies } from '../context/useMovies'
import { useToast } from '../context/useToast'
import type { Movie } from '../types'
import MovieCard from './MovieCard'

interface MovieGridProps {
  movies: Movie[]
  onEdit: (movie: Movie) => void
  onDelete: (movie: Movie) => void
}

const ACTION_BUTTON =
  'rounded border border-slate-400 px-3 py-1 text-sm text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark'

interface SortableMovieProps {
  movie: Movie
  onEdit: (movie: Movie) => void
  onDelete: (movie: Movie) => void
}

function SortableMovie({ movie, onEdit, onDelete }: SortableMovieProps) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } =
    useSortable({ id: movie.id })

  const style = { transform: CSS.Transform.toString(transform), transition }

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={isDragging ? 'relative z-10 opacity-80 shadow-xl' : undefined}
    >
      <MovieCard
        movie={movie}
        actions={
          <>
            <button
              type="button"
              ref={setActivatorNodeRef}
              {...attributes}
              {...listeners}
              aria-label={`Kéo để sắp xếp lại phim ${movie.title}`}
              className={`${ACTION_BUTTON} cursor-grab touch-none`}
            >
              ⠿ Kéo
            </button>
            <button
              type="button"
              onClick={() => onEdit(movie)}
              aria-label={`Sửa phim ${movie.title}`}
              className={ACTION_BUTTON}
            >
              Sửa
            </button>
            <button
              type="button"
              onClick={() => onDelete(movie)}
              aria-label={`Xóa phim ${movie.title}`}
              className={ACTION_BUTTON}
            >
              Xóa
            </button>
          </>
        }
      />
    </li>
  )
}

export default function MovieGrid({ movies, onEdit, onDelete }: MovieGridProps) {
  const { dispatch } = useMovies()
  const { showToast } = useToast()

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const titleOf = (id: UniqueIdentifier): string =>
    movies.find((m) => String(m.id) === String(id))?.title ?? ''

  const announcements: Announcements = {
    onDragStart: ({ active }) => `Đã nhấc phim ${titleOf(active.id)}.`,
    onDragOver: ({ active, over }) =>
      over ? `Phim ${titleOf(active.id)} đang ở trên phim ${titleOf(over.id)}.` : undefined,
    onDragEnd: ({ active, over }) =>
      over
        ? `Đã thả phim ${titleOf(active.id)} vào vị trí của phim ${titleOf(over.id)}.`
        : `Đã thả phim ${titleOf(active.id)}.`,
    onDragCancel: ({ active }) => `Đã hủy kéo phim ${titleOf(active.id)}.`,
  }

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return
    dispatch({ type: 'reorder', activeId: Number(active.id), overId: Number(over.id) })
    showToast(`Đã đổi vị trí phim "${titleOf(active.id)}".`)
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
      accessibility={{
        announcements,
        screenReaderInstructions: {
          draggable:
            'Nhấn phím cách để nhấc phim lên. Dùng phím mũi tên để di chuyển, nhấn phím cách lần nữa để thả, nhấn Esc để hủy.',
        },
      }}
    >
      <SortableContext items={movies.map((m) => m.id)} strategy={rectSortingStrategy}>
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {movies.map((movie) => (
            <SortableMovie key={movie.id} movie={movie} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  )
}
