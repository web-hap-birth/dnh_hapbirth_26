/** Danh sách ảnh album — thêm file vào `public/photos/memories/` rồi bổ sung mục mới. */
export type GalleryPhoto = {
  src: string
  caption?: string
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  { src: "/photos/balloons-sky.png", caption: "Bay cao như những ước mơ" },
  { src: "/photos/birthday-cake.png", caption: "Ngọt ngào tuổi 17" },
  { src: "/photos/gift-flowers.png", caption: "Một chút bất ngờ nhỏ" },
  { src: "/photos/sparklers.png", caption: "Lung linh và rực rỡ" },
  { src: "/placeholder-user.jpg", caption: "Khoảnh khắc đáng nhớ" },
  { src: "/placeholder.jpg", caption: "Nụ cười của em" },
  { src: "/photos/balloons-sky.png", caption: "Cùng nhau vui vẻ" },
  { src: "/photos/gift-flowers.png", caption: "Hoa và yêu thương" },
  { src: "/photos/sparklers.png", caption: "Tỏa sáng" },
  { src: "/photos/birthday-cake.png", caption: "Một ngày thật đặc biệt" },
  { src: "/placeholder-user.jpg", caption: "Thay bằng ảnh thật của em nhé" },
  { src: "/placeholder.jpg", caption: "Thêm ảnh vào lib/gallery-photos.ts" },
]
