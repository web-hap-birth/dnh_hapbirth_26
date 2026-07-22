"use client"

import { Sparkles, ArrowRight } from "lucide-react"

export function WelcomeIntro({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex flex-col items-center gap-8 text-center animate-pop-in">
      <div className="flex flex-col items-center gap-3">
        <Sparkles className="h-12 w-12 text-secondary animate-wiggle" />
        <h1 className="font-display text-4xl font-extrabold leading-tight text-foreground text-balance sm:text-5xl">
          Chào mừng đến với
          <br />
          bữa tiệc bí mật
        </h1>
        <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
          Có một điều bất ngờ đang chờ em phía trước. Hãy nhấn bắt đầu để cùng
          thắp nến, vượt thử thách và đón nhận lời chúc đặc biệt nhé!
        </p>
      </div>

      <button
        type="button"
        onClick={onStart}
        className="group flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-display text-xl font-bold text-primary-foreground shadow-xl transition hover:scale-105"
      >
        Bắt đầu thôi
        <ArrowRight className="h-6 w-6 transition group-hover:translate-x-1" />
      </button>
    </div>
  )
}
