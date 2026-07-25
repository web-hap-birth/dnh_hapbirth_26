"use client"

import { useCallback, useEffect, useState } from "react"
import confetti from "canvas-confetti"
import { Wind, Sparkles } from "lucide-react"

const CANDLE_COUNT = 17

export function CandleIntro({ onComplete }: { onComplete: () => void }) {
  const [lit, setLit] = useState<boolean[]>(() =>
    Array.from({ length: CANDLE_COUNT }, () => true),
  )
  const [done, setDone] = useState(false)

  const allOut = lit.every((l) => !l)

  const finish = useCallback(() => {
    setDone(true)
    confetti({
      particleCount: 160,
      spread: 110,
      origin: { y: 0.4 },
      colors: ["#4cc9f0", "#ffd166", "#90e0ef", "#ff8fab", "#80ed99"],
    })
    const t = setTimeout(onComplete, 1400)
    return () => clearTimeout(t)
  }, [onComplete])

  // Blow out candles one batch at a time
  const blow = useCallback(() => {
    setLit((prev) => {
      if (prev.every((l) => !l)) return prev
      const next = [...prev]
      const remaining = next.filter((l) => l).length
      const toBlow = Math.max(1, Math.ceil(remaining / 3))
      let blown = 0
      for (let i = 0; i < next.length && blown < toBlow; i++) {
        if (next[i]) {
          next[i] = false
          blown++
        }
      }
      return next
    })
  }, [])

  useEffect(() => {
    if (allOut && !done) {
      finish()
    }
  }, [allOut, done, finish])

  return (
    <div
      className={`flex flex-col items-center gap-8 text-center transition-opacity duration-700 ${
        done ? "opacity-0" : "opacity-100"
      }`}
    >
      <p className="font-display text-lg font-semibold text-foreground text-balance sm:text-xl">
        {allOut
          ? "Điều ước đã được gửi đi rồi đó!"
          : "Hãy thổi tắt 17 ngọn nến và ước một điều thật đẹp nhé!"}
      </p>

      {/* Cake */}
      <div className="relative flex flex-col items-center">
        {/* Candles */}
        <div className="flex items-end justify-center gap-1.5 px-4">
          {lit.map((isLit, i) => (
            <div key={i} className="flex flex-col items-center">
              {/* flame */}
              <div className="relative h-6 w-3">
                {isLit && (
                  <span className="animate-flame absolute bottom-0 left-1/2 h-5 w-3 rounded-full bg-gradient-to-t from-secondary via-secondary to-card shadow-[0_0_12px_4px_rgba(255,209,102,0.7)]" />
                )}
                {!isLit && (
                  <span className="absolute bottom-0 left-1/2 h-2 w-px -translate-x-1/2 bg-muted-foreground/40" />
                )}
              </div>
              {/* wax stick */}
              <div className="h-8 w-2 rounded-sm bg-gradient-to-b from-accent to-primary" />
            </div>
          ))}
        </div>
        {/* Cake body */}
        <div className="-mt-1 h-16 w-72 rounded-t-xl bg-card shadow-inner ring-1 ring-border sm:w-80" />
        <div className="h-14 w-80 rounded-2xl bg-primary shadow-xl ring-1 ring-border sm:w-96" />
      </div>

      {!allOut && (
        <button
          type="button"
          onClick={blow}
          className="group flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-display text-lg font-bold text-primary-foreground shadow-xl transition hover:scale-105"
        >
          <Wind className="h-6 w-6 transition group-hover:-translate-x-1" />
          Thổi tắt nến
        </button>
      )}

      {/* Decorative elements */}
      <div className="flex items-center gap-4">
        <Sparkles className="h-5 w-5 text-secondary animate-wiggle" />
        <span className="text-sm text-muted-foreground">
          {lit.filter((l) => l).length} / {CANDLE_COUNT} ngọn nến đang cháy
        </span>
        <Sparkles className="h-5 w-5 text-secondary animate-wiggle" style={{ animationDelay: "0.5s" }} />
      </div>
    </div>
  )
}
