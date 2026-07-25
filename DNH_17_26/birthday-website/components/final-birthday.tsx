"use client"

import { useCallback, useEffect, useState } from "react"
import confetti from "canvas-confetti"
import { Cake, PartyPopper, Heart, Sparkles, ArrowRight } from "lucide-react"
import { bigCelebration, emojiBurst, starShower } from "@/lib/confetti-effects"

export function FinalBirthday({ name: defaultName }: { name?: string }) {
  const [inputName, setInputName] = useState(defaultName ?? "")
  const [displayName, setDisplayName] = useState<string | null>(null)

  const burst = useCallback(() => {
    const colors = ["#4cc9f0", "#ffd166", "#90e0ef", "#ff8fab", "#80ed99"]
    confetti({ particleCount: 90, spread: 80, origin: { x: 0.2, y: 0.5 }, colors })
    confetti({ particleCount: 90, spread: 80, origin: { x: 0.8, y: 0.5 }, colors })
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = inputName.trim()
    if (!trimmed) return
    setDisplayName(trimmed)
  }

  useEffect(() => {
    if (!displayName) return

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
  }, [displayName])

  if (!displayName) {
    return (
      <div className="flex flex-col items-center gap-6 text-center animate-pop-in">
        <span className="flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-accent-foreground shadow">
          <PartyPopper className="h-4 w-4" />
          Bước cuối cùng
        </span>

        <h1 className="font-display text-3xl font-extrabold leading-tight text-foreground text-balance sm:text-4xl">
          Em tên gì nào?
        </h1>

        <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
          Nhập tên của em để chị gọi tên em trong lời chúc sinh nhật nhé!
        </p>

        <form onSubmit={handleSubmit} className="flex w-full max-w-sm flex-col gap-4">
          <input
            type="text"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
            placeholder="Nhập tên của em..."
            autoFocus
            className="w-full rounded-2xl border-2 border-border bg-card px-5 py-4 text-center font-display text-xl font-semibold text-foreground shadow-md outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          <button
            type="submit"
            disabled={!inputName.trim()}
            className="group flex items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 font-display text-lg font-bold text-primary-foreground shadow-xl transition hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
          >
            <Sparkles className="h-5 w-5 animate-wiggle" />
            Tiếp tục nhé!
            <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
          </button>
        </form>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-6 text-center animate-pop-in">
      <span className="flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-accent-foreground shadow animate-pulse-glow">
        <PartyPopper className="h-4 w-4" />
        Happy Birthday
      </span>

      <h1 className="font-display text-4xl font-extrabold leading-tight text-foreground text-balance sm:text-5xl">
        Chúc Mừng Sinh Nhật
      </h1>

      <div className="relative my-2 flex items-center justify-center">
        <span className="font-display text-[7rem] font-extrabold leading-none text-primary drop-shadow-sm sm:text-[10rem] animate-bounce-in">
          17
        </span>
        <Cake className="absolute -right-6 -top-2 h-10 w-10 text-secondary animate-gentle-bob sm:h-14 sm:w-14" />
        {/* Sparkles around the number */}
        <div className="absolute -left-4 top-1/2 -translate-y-1/2">
          <Sparkles className="h-6 w-6 text-secondary animate-sparkle" />
        </div>
        <div className="absolute -right-4 top-1/4">
          <Sparkles className="h-5 w-5 text-accent animate-sparkle" style={{ animationDelay: "0.5s" }} />
        </div>
      </div>

      <p className="font-display text-2xl font-bold text-foreground sm:text-3xl animate-slide-up">
        Tuổi 17 rực rỡ, {displayName} ơi!
      </p>

      <p className="max-w-md text-pretty leading-relaxed text-muted-foreground animate-slide-up" style={{ animationDelay: "0.2s" }}>
        Chị mong tuổi mới sẽ mang đến em thật nhiều niềm vui, sức khỏe và những
        ước mơ thành hiện thực. Mãi giữ nụ cười rạng rỡ ấy nhé!
      </p>

      <div className="flex flex-col gap-3 sm:flex-row">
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
          onClick={emojiBurst}
          className="flex items-center gap-2 rounded-full bg-secondary px-7 py-3 font-semibold text-secondary-foreground shadow-md transition hover:scale-105"
        >
          <PartyPopper className="h-5 w-5" />
          Bắn emoji
        </button>
      </div>
    </div>
  )
}
