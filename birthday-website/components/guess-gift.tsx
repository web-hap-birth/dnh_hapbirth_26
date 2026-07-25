"use client"

import { useState } from "react"
import confetti from "canvas-confetti"
import { Gift, PartyPopper, RotateCcw } from "lucide-react"

interface GuessGiftProps {
  onComplete: () => void
}

const OPTIONS = [
  { id: 1, label: "🎂 Bánh sinh nhật", emoji: "🎂" },
  { id: 2, label: "💐 Bó hoa", emoji: "💐" },
  { id: 3, label: "💝 Thơ tình", emoji: "💝" },
  { id: 4, label: "🎁 Quà bí mật", emoji: "🎁" },
]

export function GuessGift({ onComplete }: GuessGiftProps) {
  const [selected, setSelected] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)

  const handleGuess = () => {
    if (selected === null) return

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#ff85a1", "#ffd166", "#9d4edd"],
    })
    setShowResult(true)
  }

  const handleContinue = () => {
    onComplete()
  }

  const correctAnswer = 4 // Quà bí mật

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        {/* Header */}
        <div className="mb-8 animate-bounce-in">
          <Gift className="mx-auto mb-4 h-16 w-16 text-primary animate-bounce" />
          <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            🎁 Đoán Quà!
          </h2>
          <p className="mt-2 text-muted-foreground">
            Chị tặng em món quà gì nhỉ?
          </p>
        </div>

        {/* Options */}
        <div className="mb-6 space-y-3">
          {OPTIONS.map((option) => {
            const isSelected = selected === option.id
            const isCorrect = option.id === correctAnswer

            return (
              <button
                key={option.id}
                onClick={() => !showResult && setSelected(option.id)}
                disabled={showResult}
                className={`w-full rounded-2xl border-2 p-4 text-left font-semibold transition-all ${
                  showResult
                    ? isCorrect
                      ? "translate-x-2 border-primary bg-primary/20 text-primary scale-105"
                      : isSelected
                      ? "translate-x-2 border-red-500 bg-red-500/20 text-red-500 opacity-50"
                      : "border-border bg-muted/50 opacity-50"
                    : isSelected
                    ? "scale-105 border-primary bg-primary/10"
                    : "border-border bg-muted/50 hover:scale-105 hover:border-primary hover:bg-primary/10"
                }`}
              >
                {option.label}
              </button>
            )
          })}
        </div>

        {/* Buttons */}
        {!showResult ? (
          <button
            onClick={handleGuess}
            disabled={selected === null}
            className="group flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-4 font-display text-lg font-bold text-primary-foreground shadow-xl transition-all hover:scale-105 hover:shadow-2xl disabled:opacity-50 disabled:hover:scale-100"
          >
            <span>Đoán ngay!</span>
            <RotateCcw className="h-5 w-5 transition group-hover:rotate-180" />
          </button>
        ) : (
          <div className="animate-bounce-in space-y-4">
            <div className="rounded-2xl border-2 border-primary bg-primary/10 p-4">
              <p className="font-display text-lg font-bold text-primary">
                🎉 Đáp án đúng! Món quà của em là... một món quà bí mật đáng yêu!
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                (Và em sẽ được khám phá nó khi hoàn thành thử thách cuối cùng nha!)
              </p>
            </div>
            <button
              onClick={handleContinue}
              className="group flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-4 font-display text-lg font-bold text-primary-foreground shadow-xl transition-all hover:scale-105 hover:shadow-2xl"
            >
              <span>Tiếp tục nào!</span>
              <PartyPopper className="h-5 w-5 transition group-hover:rotate-12" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
