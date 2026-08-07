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
  { src: "/photos/b.jpg", caption: "bảo bối của tui đây nè" },
  { src: "/photos/c.jpg", caption: "metro ngày đêm" },
  { src: "/photos/d.jpg", caption: "cười lên đi nào" },
  { src: "/photos/e.jpg", caption: "em đây nè" },
  { src: "/photos/ee.jpg", caption: "ê nè nhìn đây" },
  { src: "/photos/g.jpg", caption: "g thích ghé qua đây nè" },
  { src: "/photos/ghj.jpg", caption: "hjx cute quá" },
  { src: "/photos/fdgh.jpg", caption: "mèo nè" },
  { src: "/photos/bgfvdx.jpg", caption: "vô tri vãi nè" },
  { src: "/photos/dgrf.jpg", caption: "đẹp hông" },
  { src: "/photos/hj.jpg", caption: "hj nè bạn ơi" },
  { src: "/photos/q.jpg", caption: "đồ kỷ niệm nè" },
  { src: "/photos/r.jpg", caption: "đồ kỷ niệm nè" },
  { src: "/photos/sleep_home.jpg", caption: "về nhà ngủ thôi nè" },
  { src: "/photos/a.jpg", caption: "night" },
  { src: "/photos/uty.jpg", caption: "bé tên đồng nha bạn ơi" },
  { src: "/photos/1786117498908_775893096072543789_6628667597005428244_808d709595c571642c177236b1f11f97.jpg", caption: "today" },
  { src: "/photos/1786117520430_775893096072543789_6628667597005428244_681cc673f2aa7d130f9b6ab00fef5d0a.jpg", caption: "distric 2" },
  { src: "/photos/1786117520673_775893096072543789_6628667597005428244_2fd203468da7ff1e898cfcd698a2a902.jpg", caption: "LM 81" },
  { src: "/photos/1786117520845_775893096072543789_6628667597005428244_dd980d9774e8b11d2b7332e9b6843ff4.jpg", caption: "Sunny"},
]

export const memoryFlashcard = {
  title: "Vài khoảng khắc Sài Gòn nè",
  subtitle: "Chọn ảnh trước hoặc ảnh tiếp theo",
  prevLabel: "Quá khứ",
  nextLabel: "Tương lai",
}
