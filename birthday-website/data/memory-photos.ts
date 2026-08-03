/**
 * KHO ẢNH SLIDESHOW + FLASHCARD
 * Thêm ảnh: copy vào public/photos/ rồi thêm dòng vào memoryPhotos.
 */

export type MemoryPhoto = {
  src: string
  caption: string
}

export const memoryPhotos: MemoryPhoto[] = [
  { src: "/photos/pretty.jpg", caption: "Xinh hông nè" },
  { src: "/photos/ghim.jpg", caption: "nhìn muốn chôm vài cái quá" },
  { src: "/photos/nialy.jpg", caption: "bé xúc xích mắt to tròn cute" },
  { src: "/photos/nai.jpg", caption: "Hiền lành như nai" },
  { src: "/photos/cloud.jpg", caption: "give u cloud heart " },
  { src: "/photos/map.jpg", caption: "Alaska nè sieu bồng bềnh luôn" },
  { src: "/photos/nau.jpg", caption: "bé nâ cute nè" },
  { src: "/photos/nau_lied.jpg", caption: "I need sleep" },
  { src: "/photos/art.jpg", caption: "lót ly mà cỡ này " },
  { src: "/photos/img.jpg", caption: "gương mặt  tiêu biểu" },
  { src: "/photos/bor.jpg", caption: "siêu phá" },
  { src: "/photos/slay.jpg", caption: "Slay hết nấc luôn" },
  { src: "/photos/sleep.jpg", caption: "mẻ nằm ngủ mà mẻ nằm cỡ này " },
  { src: "/photos/bong.jpg", caption: "ôi thú nhồi bông biết đi" },
  { src: "/photos/daudong.jpg", caption: "bé iu nè dễ cưng lắm luôn" },
  { src: "/photos/gnight.jpg", caption: "good night Sài Gòn" },
  { src: "/photos/iu.jpg", caption: "iu iu iu" },
  { src: "/photos/list.jpg", caption: "list này khá dày" },
  { src: "/photos/mapne.jpg", caption: "hiền khô lắm luôn mà bự nhìn cũng hơi rén" },
  { src: "/photos/sleep_home.jpg", caption: "người thì đau cẳng máy mẻ thì ngủ thẳng cẳng" },
]

export const memoryFlashcard = {
  title: "Vài khoảng khắc Sài Gòn nè",
  subtitle: "Chọn ảnh trước hoặc ảnh tiếp theo",
  prevLabel: "Quá khứ",
  nextLabel: "Tương lai",
}
