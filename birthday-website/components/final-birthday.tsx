"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Cake, PartyPopper, Heart, Sparkles, ArrowRight, ArrowLeft } from "lucide-react"
import Image from "next/image"
import { bigCelebration, starShower } from "@/lib/confetti-effects"

import loadingCatGif from "@/public/assets/gif/Lettter/loading_cat.gif"
import celebrationGif from "@/public/assets/gif/right/yayy.jpg"

const WISH_LINES = [
  "Gửi em tuổi mới...,",
  "Hôm nay là một ngày thật đặc biệt — ngày mà 17 năm trước, thế giới đã có thêm một người con gái xinh xắn, đáng yêu nhất. Cô gái bé nhỏ ngày nào giờ đã trưởng thành thật nhiều rồi.",
  "Mong rằng ở tuổi 17 mới này, em luôn mỉm cười rạng rỡ, luôn kiên cường trước mọi thử thách, và luôn giữ trong tim sự ngây thơ, trong sáng.",
  "Hãy dám ước mơ thật lớn, dám yêu thương thật sâu và dám sống thật trọn vẹn từng khoảnh khắc, em nhé.",
  "Hoàn thành bài thi tốt nghiệp thật thật tốt, làm bài thật tự tin, đạt kết quả như ý muốn, hoàn thành nguyện vọng của mình và mở ra một hành trình mới thật rực rỡ phía trước.",
  "Chúc em luôn mạnh mẽ trên con đường học tập, luôn giữ được đam mê và nhiệt huyết với những gì mình yêu thích.",
  "Chúc em sớm gặp được những người bạn chân thành, và một ngày nào đó sẽ có người yêu thương em hết mực, trân trọng em như em xứng đáng được nhận.",
  "Chúc em luôn khỏe mạnh, luôn được bao bọc bởi những người yêu thương, và luôn tìm thấy niềm vui trong những điều giản dị nhất của cuộc sống.",
  "Dù mai này có ra sao, hy vọng em sẽ luôn thật hạnh phúc, thật bình yên và thật rạng rỡ. Em chính là món quà quý giá ...",
  "Chúc em có một ngày sinh nhật thật ấm áp, thật ngọt ngào và tràn đầy yêu thương! Yêu em rất nhiều!",
]

const FULL_TEXT = WISH_LINES.join("\n\n")

function celebrate() {
  bigCelebration()
}

type Phase = "intro" | "wish" | "final"

export function FinalBirthday({ name, onBack }: { name?: string; onBack?: () => void }) {
  const [phase, setPhase] = useState<Phase>("intro")
  const [typed, setTyped] = useState("")
  const [showCat, setShowCat] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const finishedTyping = typed.length >= FULL_TEXT.length

  const burst = useCallback(() => {
    bigCelebration()
  }, [])

  const handleOpenWish = useCallback(() => {
    setPhase("wish")
    celebrate()
  }, [])

  useEffect(() => {
    if (phase !== "wish") return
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
  }, [phase])

  useEffect(() => {
    if (phase !== "final") return
    const t = setTimeout(() => {
      bigCelebration()
      setTimeout(starShower, 1500)
    }, 300)
    const interval = setInterval(() => {
      bigCelebration()
    }, 4000)
    return () => {
      clearTimeout(t)
      clearInterval(interval)
    }
  }, [phase])

  // Intro screen
  if (phase === "intro") {
    return (
      <div className="relative flex w-full items-center justify-center px-4 py-8">
        {onBack && (
          <button
            onClick={onBack}
            className="absolute left-4 top-4 z-20 rounded-full border border-primary/30 bg-background/80 px-3 py-1.5 text-xs font-semibold text-primary backdrop-blur-sm transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            ← Back
          </button>
        )}

        <div className="flex w-full max-w-md flex-col items-center justify-center text-center animate-pop-in">
          <Sparkles className="mb-6 h-16 w-16 text-primary animate-float" />
          <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Lời Chúc Từ Chị
          </h2>
          <p className="mt-4 text-muted-foreground">
            Em đã sẵn sàng đọc lời chúc từ chị chưa nào?
          </p>
          <button
            onClick={handleOpenWish}
            className="mt-8 flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-display text-lg font-bold text-primary-foreground shadow-xl transition hover:scale-105"
          >
            <Sparkles className="h-5 w-5 animate-wiggle" />
            Mở lời chúc
          </button>
        </div>
      </div>
    )
  }

  // Wish letter
  if (phase === "wish") {
    return (
      <div className="relative flex w-full items-start justify-center px-4 py-8">
        <button
          onClick={() => setPhase("intro")}
          className="absolute left-4 top-4 z-20 rounded-full border border-primary/30 bg-background/80 px-3 py-1.5 text-xs font-semibold text-primary backdrop-blur-sm transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
        >
          ← Back
        </button>

        <div className="flex w-full max-w-2xl flex-col items-center">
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
                — mừng em tuổi mới
              </p>
            )}
          </div>

          {showCat && !finishedTyping && (
            <div className="mt-4 flex flex-col items-center gap-2">
              <div className="relative h-20 w-20 overflow-hidden rounded-xl">
                <Image
                  src={loadingCatGif.src}
                  alt="Loading..."
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <span className="text-sm text-muted-foreground">Đang viết lời chúc...</span>
            </div>
          )}

          {finishedTyping && (
            <button
              onClick={() => setPhase("final")}
              className="mt-6 flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-display text-lg font-bold text-primary-foreground shadow-xl transition hover:scale-105"
            >
              Xem tiếp
              <ArrowRight className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    )
  }

  // Final celebration
  return (
    <div className="relative flex w-full flex-col items-center justify-center gap-6 px-4 py-8 text-center animate-pop-in">
      <button
        onClick={() => setPhase("wish")}
        className="absolute left-4 top-4 z-20 rounded-full border border-primary/30 bg-background/80 px-3 py-1.5 text-xs font-semibold text-primary backdrop-blur-sm transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
      >
        ← Back
      </button>

      <div className="flex w-full flex-col items-center justify-center">
        <span className="flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-accent-foreground shadow animate-pulse-glow">
          <PartyPopper className="h-4 w-4" />
          Happy Birthday
        </span>

        <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-foreground text-balance sm:text-5xl">
          Chúc Mừng Sinh Nhật
        </h1>

        <div className="relative my-4 flex items-center justify-center">
          <span className="font-display text-[7rem] font-extrabold leading-none text-primary drop-shadow-sm sm:text-[10rem] animate-bounce-in">
            17
          </span>
          <Cake className="absolute -right-6 -top-2 h-10 w-10 text-secondary animate-gentle-bob sm:h-14 sm:w-14" />
        </div>

        {/* Celebration GIF */}
        <div className="relative h-32 w-32 overflow-hidden rounded-2xl shadow-xl">
          <Image
            src={celebrationGif.src}
            alt="Chúc mừng"
            fill
            className="object-cover"
            unoptimized
          />
        </div>

        {name && (
          <p className="font-display text-2xl font-bold text-foreground sm:text-3xl animate-slide-up">
            {name}
          </p>
        )}

        <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground animate-slide-up" style={{ animationDelay: "0.2s" }}>
          Chị mong tuổi mới sẽ mang đến em thật nhiều niềm vui, sức khỏe và những
          ước mơ thành hiện thực. Mãi giữ nụ cười rạng rỡ ấy nhé!
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={burst}
            className="flex items-center gap-2 rounded-full bg-primary px-7 py-3 font-semibold text-primary-foreground shadow-md transition hover:scale-105"
          >
            <Heart className="h-5 w-5 fill-current" />
            Bắn pháo giấy
          </button>
          <button
            type="button"
            onClick={bigCelebration}
            className="flex items-center gap-2 rounded-full bg-secondary px-7 py-3 font-semibold text-secondary-foreground shadow-md transition hover:scale-105"
          >
            <PartyPopper className="h-5 w-5" />
            Bắn confetti
          </button>
        </div>
      </div>
    </div>
  )
}
