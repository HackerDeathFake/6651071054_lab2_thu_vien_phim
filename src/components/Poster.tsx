import type { Movie } from '../types'

function buildPosterUri(title: string, hue: number): string {
  const safeTitle = title.replace(/&/g, '&amp;').replace(/</g, '&lt;')
  const words = safeTitle.split(' ')
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    if ((current + ' ' + word).trim().length > 16 && current) {
      lines.push(current)
      current = word
    } else {
      current = (current + ' ' + word).trim()
    }
  }
  if (current) lines.push(current)
  const visible = lines.slice(0, 4)
  const startY = 225 - (visible.length - 1) * 16
  const tspans = visible
    .map((line, i) => `<tspan x="150" y="${startY + i * 32}">${line}</tspan>`)
    .join('')
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 450">` +
    `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="hsl(${hue},55%,28%)"/>` +
    `<stop offset="1" stop-color="hsl(${(hue + 40) % 360},60%,16%)"/>` +
    `</linearGradient></defs>` +
    `<rect width="300" height="450" fill="url(#g)"/>` +
    `<text text-anchor="middle" font-family="Arial,sans-serif" font-size="26" font-weight="700" fill="#fff">${tspans}</text>` +
    `</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

interface PosterProps {
  movie: Pick<Movie, 'title' | 'hue' | 'poster'>
  className?: string
}

export default function Poster({ movie, className = '' }: PosterProps) {
  const hasPoster = Boolean(movie.poster)
  const src = hasPoster
    ? `${import.meta.env.BASE_URL}${movie.poster}`
    : buildPosterUri(movie.title, movie.hue)
  const alt = hasPoster
    ? `Poster phim ${movie.title}`
    : `Ảnh minh họa cho phim ${movie.title}`

  return (
    <img
      src={src}
      alt={alt}
      width={300}
      height={450}
      loading="lazy"
      className={`aspect-[2/3] w-full object-cover ${className}`}
    />
  )
}
