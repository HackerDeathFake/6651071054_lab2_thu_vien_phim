import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="bg-brand-dark text-white">
      <nav
        aria-label="Điều hướng chính"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3"
      >
        <Link
          to="/"
          className="text-xl font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Thư viện phim
        </Link>
      </nav>
    </header>
  )
}
