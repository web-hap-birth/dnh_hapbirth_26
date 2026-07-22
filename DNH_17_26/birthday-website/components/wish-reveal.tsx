"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import confetti from "canvas-confetti"
import { Heart, Sparkles, ArrowRight } from "lucide-react"

const WISH_LINES = [
  "Gửi em gái yêu quý mến của chị,",
  "Hôm nay là một ngày thật đặc biệt — ngày mà 17 năm trước, mẹ đã ban cho chị một người em gái xinh xắn, đáng yêu nhất quả đất. Cậu bé ngày nào giờ đã trưởng thành thật nhiều, và chị vô cùng tự hào khi được là chị của em.",
  "Chị chúc em trong tuổi 17 này: luôn mỉm cười rạng rỡ, luôn kiên cường trước mọi thử thách, và luôn giữ trong tim sự ngây thơ, trong sáng. Hãy dám ước mơ thật lớn, dám yêu thương thật sâu và dám sống thật trọn vẹn, em nhé.",
  "Dù mai này có ra sao, chị vẫn sẽ luôn bên em, lắng nghe em, và san sẻ cùng em. Em là món quà quý giá nhất mà cuộc đời ban tặng cho chị.",
  "🌸💐 Và còn một điều nhỏ xinh nữa — chị có tặng em một bó hoa đáng yêu gồm cúc họa mi và hoa lan, những loài hoa tượng trương cho sự trường thọ, may mắn, niềm vui và tình yêu thương. Chị biết em rất thích hoa lan, chị hy vọng em sẽ thích nó!",
  "Chúc em gái yêu của chị một sinh nhật thật tuyệt vời! Yêu em rất nhiều!",
]

const PHOTOS = [
  { src: "/photos/balloons-sky.png", caption: "Bay cao như những ước mơ", rotate: "-4deg" },
  { src: "/photos/birthday-cake.png", caption: "Ngọt ngào tuổi 17", rotate: "3deg" },
  { src: "/photos/gift-flowers.png", caption: "Một chút bất ngờ nhỏ", rotate: "-2deg" },
  { src: "/photos/sparklers.png", caption: "Lung linh và rực rỡ", rotate: "4deg" },
]

const FULL_TEXT = WISH_LINES.join("\n\n")

function celebrate() {
  const colors = ["#4cc9f0", "#ffd166", "#90e0ef", "#ff8fab", "#80ed99"]
  confetti({ particleCount: 130, spread: 100, origin: { y: 0.6 }, colors })
}

export function WishReveal({ name, onComplete }: { name?: string; onComplete?: () => void }) {
  const [open, setOpen] = useState(false)
  const [typed, setTyped] = useState("")
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const finishedTyping = typed.length >= FULL_TEXT.length

  const handleOpen = useCallback(() => {
    if (open) return
    setOpen(true)
    celebrate()
  }, [open])

  useEffect(() => {
    if (!open) return
    let i = 0
    intervalRef.current = setInterval(() => {
      i += 1
      setTyped(FULL_TEXT.slice(0, i))
      if (i >= FULL_TEXT.length && intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }, 28)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [open])

  if (!open) {
    return (
      <div className="flex flex-col items-center gap-6 text-center animate-pop-in">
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
      {/* Handwritten letter */}
      <div className="w-full rounded-3xl bg-card p-6 shadow-xl ring-1 ring-border sm:p-10">
        <div className="mb-6 flex items-center justify-center gap-2">
          <Heart className="h-5 w-5 fill-accent text-accent" />
          <span className="font-display text-sm font-semibold uppercase tracking-widest text-primary">
            Thư gửi em gái yêu
          </span>
          <Heart className="h-5 w-5 fill-accent text-accent" />
        </div>
        <p className="whitespace-pre-wrap font-display text-lg leading-relaxed text-foreground/90 text-pretty sm:text-xl">
          {typed}
          {!finishedTyping && (
            <span className="animate-caret ml-0.5 inline-block">|</span>
          )}
        </p>
        {finishedTyping && (
          <p className="mt-6 text-right font-display text-lg font-bold text-primary">
            — Yêu em gái nhiều lắm, chị của em 💕
          </p>
        )}
      </div>

      {/* Photo album */}
      <div className="w-full">
        <h2 className="mb-6 text-center font-display text-2xl font-bold text-foreground">
          Album kỷ niệm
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
          <Sparkles className="h-4 w-4" />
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
