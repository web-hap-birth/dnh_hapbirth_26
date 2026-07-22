"use client"

import { useState } from "react"
import confetti from "canvas-confetti"
import { Brain, PartyPopper, ChevronRight } from "lucide-react"

interface FunQAProps {
  onComplete: () => void
}

const QUESTIONS = [
  {
    question: "Năm sinh của Nguyễn Du là năm nào? 📚",
    options: ["1766", "1765", "1762"],
    correct: 1,
    emoji: "📖",
  },
  {
    question: "Thủ đô của Nhật Bản là gì? 🗾",
    options: ["Osaka", "Kyoto", "Tokyo"],
    correct: 2,
    emoji: "🏯",
  },
  {
    question: "Con sông dài nhất Việt Nam là gì? 🌊",
    options: ["Sông Hồng", "Sông Mekong", "Sông Đà"],
    correct: 1,
    emoji: "💧",
  },
  {
    question: "Trái cây nào được gọi là 'vua của các loại quả'? 👑",
    options: ["Xoài", "Măng cụt", "Sầu riêng"],
    correct: 1,
    emoji: "👑",
  },
  {
    question: "1 năm có bao nhiêu tuần? 📅",
    options: ["48 tuần", "52 tuần", "54 tuần"],
    correct: 1,
    emoji: "🗓️",
  },
]

export function FunQA({ onComplete }: FunQAProps) {
  const [currentQ, setCurrentQ] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)

  const question = QUESTIONS[currentQ]

  const handleAnswer = (index: number) => {
    setSelected(index)
    setShowResult(true)

    setTimeout(() => {
      if (currentQ < QUESTIONS.length - 1) {
        setCurrentQ(currentQ + 1)
        setSelected(null)
        setShowResult(false)
      } else {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#ff85a1", "#ffd166", "#9d4edd", "#4cc9f0"],
        })
        onComplete()
      }
    }, 1500)
  }

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        {/* Header */}
        <div className="mb-8 animate-bounce-in">
          <Brain className="mx-auto mb-4 h-16 w-16 text-primary" />
          <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Hỏi Đáp Vui ✨
          </h2>
          <p className="mt-2 text-muted-foreground">
            Trả lời đúng để nhận quà nào!
          </p>
        </div>

        {/* Progress */}
        <div className="mb-6 flex justify-center gap-2">
          {QUESTIONS.map((_, i) => (
            <div
              key={i}
              className={`h-2 w-8 rounded-full transition-all ${
                i <= currentQ ? "bg-primary" : "bg-muted"
              }`}
            />
          ))}
        </div>

        {/* Question card */}
        <div className="rounded-3xl border-2 border-border bg-card/80 p-6 shadow-xl backdrop-blur-sm">
          <div className="mb-6 text-6xl">{question.emoji}</div>
          <h3 className="mb-6 font-display text-2xl font-bold text-foreground">
            {question.question}
          </h3>

          <div className="space-y-3">
            {question.options.map((option, i) => {
              const isCorrect = i === question.correct
              const isSelected = i === selected

              return (
                <button
                  key={i}
                  onClick={() => !showResult && handleAnswer(i)}
                  disabled={showResult}
                  className={`w-full rounded-2xl border-2 p-4 text-left font-semibold transition-all ${
                    showResult
                      ? isCorrect
                        ? "translate-x-2 border-primary bg-primary/20 text-primary"
                        : isSelected
                        ? "translate-x-2 border-red-500 bg-red-500/20 text-red-500"
                        : "border-border bg-muted/50 text-muted-foreground"
                      : "border-border bg-muted/50 hover:scale-105 hover:border-primary hover:bg-primary/10"
                  }`}
                >
                  {option}
                </button>
              )
            })}
          </div>
        </div>

        {/* Next button hint */}
        <div className="mt-6 flex items-center justify-center gap-2 text-muted-foreground">
          <PartyPopper className="h-5 w-5" />
          <span className="text-sm">
            {showResult ? "Tuyệt vời! 🎉" : "Chọn câu trả lời của bạn"}
          </span>
        </div>
      </div>
    </div>
  )
}
