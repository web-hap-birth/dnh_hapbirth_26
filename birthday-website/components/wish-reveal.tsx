"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Heart, Sparkles, ArrowRight } from "lucide-react"
import { bigCelebration } from "@/lib/confetti-effects"

import loadingCatGif from "@/public/assets/gif/Lettter/loading_cat.gif"
import letterGif from "@/public/assets/gif/Lettter/letter.jpg"

const WISH_LINES = [
  "Gửi em  tuổi mới...,",
  "Hôm nay là một ngày thật đặc biệt — ngày mà 17 năm trước, thế giới đã có thêm một người con gái xinh xắn, đáng yêu nhất. Cô gái bé nhỏ ngày nào giờ đã trưởng thành thật nhiều rồi.",
  "Mong rằng ở tuổi 17 mới này, em luôn mỉm cười rạng rỡ, luôn kiên cường trước mọi thử thách, và luôn giữ trong tim sự ngây thơ, trong sáng.",
  "Hãy dám ước mơ thật lớn, dám yêu thương thật sâu và dám sống thật trọn vẹn từng khoảnh khắc, em nhé.",
  "Hoàn thành bài thi tốt nghiệp thật thật tốt, làm bài thật tự tin, đạt kết quả như ý muốn, hoàn thành nguyện vọng của mình và mở ra một hành trình mới thật rực rỡ phía trước.",
  "Chúc em luôn mạnh mẽ trên con đường học tập, luôn giữ được đam mê và nhiệt huyết với những gì mình yêu thích.",
  "Chúc em sớm gặp được những người bạn chân thành, và một ngày nào đó sẽ có người yêu thương em hết mực, trân trọng em như em xứng đáng được nhận.",
  "Chúc em luôn khỏe mạnh, luôn được bao bọc bởi những người yêu thương, và luôn tìm thấy niềm vui trong những điều giản dị nhất của cuộc sống.",
  "Dù mai này có ra sao, hy vọng em sẽ luôn thật hạnh phúc, thật bình yên và thật rạng rỡ. Em chính là món quà quý giá mà thế giới đã mang đến .",
  "Chúc em có  một ngày sinh nhật thật ấm áp, thật ngọt ngào và tràn đầy yêu thương! ",
]

const PHOTOS = [
  { src: "/photos/balloons-sky.png", caption: "Bay cao như những ước mơ", rotate: "-4deg" },
  { src: "/photos/birthday-cake.png", caption: "Ngọt ngào tuổi 17", rotate: "3deg" },
  { src: "/photos/gift-flowers.png", caption: "Một chút bất ngờ nhỏ", rotate: "-2deg" },
  { src: "/photos/sparklers.png", caption: "Lung linh và rực rỡ", rotate: "4deg" },
]

const FULL_TEXT = WISH_LINES.join("\n\n")

function celebrate() {
  // Không bắn emoji ở đây
}

export function WishReveal({ name, onComplete }: { name?: string; onComplete?: () => void }) {
  const [open, setOpen] = useState(false)
  const [typed, setTyped] = useState("")
  const [showCat, setShowCat] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const finishedTyping = typed.length >= FULL_TEXT.length

  const handleOpen = useCallback(() => {
    if (open) return
    setOpen(true)
    celebrate()
  }, [open])

  useEffect(() => {
    if (!open) return
    setShowCat(true)
    let i = 0
    intervalRef.current = setInterval(() => {
      i += 1
      setTyped(FULL_TEXT.slice(0, i))
      if (i >= FULL_TEXT.length && intervalRef.current) {
        clearInterval(intervalRef.current)
        setTimeout(() => setShowCat(false), 500)
      }
    }, 28)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [open])

  if (!open) {
    return (
      <div className="flex flex-col items-center gap-6 text-center animate-pop-in">
        <div className="relative h-40 w-40 overflow-hidden rounded-2xl shadow-xl">
          <Image
            src={letterGif.src}
            alt="Nhận thư"
            fill
            className="object-cover"
            unoptimized
          />
        </div>
        <p className="text-lg font-medium text-muted-foreground text-balance">
          Em đã sẵn sàng đọc lời chúc từ chị chưa nào?
        </p>
        <button
          type="button"
          onClick={handleOpen}
          className="group flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-display text-xl font-bold text-primary-foreground shadow-xl transition hover:scale-105"
        >
          <Sparkles className="h-6 w-6 animate-wiggle" />
          Mở lời chúc
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-10 animate-pop-in">
      {/* Loading cat while typing */}
      {showCat && !finishedTyping && (
        <div className="flex flex-col items-center gap-2">
          <div className="relative h-24 w-24 overflow-hidden rounded-xl shadow-lg">
            <Image
              src={loadingCatGif.src}
              alt="Đang viết..."
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          <span className="text-sm text-muted-foreground">Đang viết lời chúc...</span>
        </div>
      )}

      {/* Handwritten letter */}
      <div className="w-full rounded-3xl bg-card p-6 shadow-xl ring-1 ring-border sm:p-10">
        <div className="mb-6 flex items-center justify-center gap-2">
          <span className="font-display text-sm font-semibold uppercase tracking-widest text-primary">
            hành trình tương lai
          </span>
        </div>
        <p className="whitespace-pre-wrap font-display text-lg leading-relaxed text-foreground/90 text-pretty sm:text-xl">
          {typed}
          {!finishedTyping && (
            <span className="animate-caret ml-0.5 inline-block">|</span>
          )}
        </p>
        {finishedTyping && (
          <p className="mt-6 text-right font-display text-lg font-bold text-primary">
            —  mừng em tuổi mới
          </p>
        )}
      </div>

      {/* Photo album */}
      <div className="w-full">
        <h2 className="mb-6 text-center font-display text-2xl font-bold text-foreground">
          Lăng Thăng Sài Gòn
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
          {PHOTOS.map((photo, i) => (
            <div
              key={photo.src}
              className="animate-slide-up"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <figure
                className="group relative rounded-2xl bg-card p-3 pb-5 shadow-lg ring-1 ring-border transition-all duration-300 hover:scale-105 hover:rotate-0 hover:shadow-2xl hover:ring-primary"
                style={{ transform: `rotate(${photo.rotate})` }}
              >
                {/* Decorative corner */}
                <div className="absolute -left-1 -top-1 h-4 w-4 rounded-tl-xl border-l-2 border-t-2 border-primary/50" />
                <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-br-xl border-b-2 border-r-2 border-primary/50" />
                
                <div className="relative aspect-square w-full overflow-hidden rounded-lg">
                  <Image
                    src={photo.src || "/placeholder.svg"}
                    alt={photo.caption}
                    fill
                    sizes="(max-width: 768px) 45vw, 22vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
                <figcaption className="mt-3 text-center font-display text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                  {photo.caption}
                </figcaption>
                {/* Sparkle effect */}
                <div className="absolute right-2 top-2 animate-sparkle opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Sparkles className="h-5 w-5 text-secondary" />
                </div>
              </figure>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={celebrate}
          className="flex items-center gap-2 rounded-full bg-secondary px-6 py-3 font-semibold text-secondary-foreground shadow-md transition hover:scale-105"
        >
          Bắn pháo giấy nào!
        </button>
        {onComplete && (
          <button
            type="button"
            onClick={onComplete}
            className="group flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-md transition hover:scale-105"
          >
            Xem điều cuối cùng
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </button>
        )}
      </div>
    </div>
  )
}
