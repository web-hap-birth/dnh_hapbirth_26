"use client"

import { Sparkles, ArrowRight, ArrowLeft } from "lucide-react"

interface WelcomeIntroProps {
  onStart: () => void
  onBack?: () => void
}

export function WelcomeIntro({ onStart, onBack }: WelcomeIntroProps) {
  return (
    <div className="relative flex flex-col items-center gap-8 text-center animate-pop-in">
      {onBack && (
        <button
          onClick={onBack}
          className="absolute left-4 top-4 rounded-full border border-primary/30 bg-background/80 px-3 py-1.5 text-xs font-semibold text-primary backdrop-blur-sm transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
        >
          ← Back
        </button>
      )}

      <div className="flex flex-col items-center gap-3">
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
