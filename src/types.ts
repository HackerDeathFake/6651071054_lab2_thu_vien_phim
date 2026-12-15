export interface Movie {
  id: number
  title: string
  year: number
  genres: string[]
  director: string
  /** Thời lượng, đơn vị phút */
  duration: number
  /** Điểm đánh giá trên thang 10 */
  rating: number
  description: string
  cast: string[]
  /** Góc màu (0-360) dùng để vẽ ảnh minh họa khi phim chưa có poster */
  hue: number
  /** Đường dẫn poster trong thư mục public (vd: "posters/inception.jpg"). Không có thì dùng ảnh minh họa tự vẽ */
  poster?: string
}
