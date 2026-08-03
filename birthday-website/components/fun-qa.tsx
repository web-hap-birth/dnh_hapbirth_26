"use client"

import { useState } from "react"
import { Brain, PartyPopper, ChevronRight, ChevronLeft, ArrowRight } from "lucide-react"
import { emojiBurst } from "@/lib/confetti-effects"

interface FunQAProps {
  onComplete: () => void
  onBack?: () => void
  onNext?: () => void
}

const QUESTIONS = [
  {
    question: "Tổng ba góc trong một tam giác bằng bao nhiêu độ?",
    options: ["90°", "180°", "360°"],
    correct: 1,
  },
  {
    question: "Ai là tác giả của 'Truyện Kiều'?",
    options: ["Nguyễn Trãi", "Nguyễn Du", "Hồ Xuân Hương"],
    correct: 1,
  },
  {
    question: "Đơn vị đo cường độ dòng điện là gì?",
    options: ["Volt (V)", "Ampe (A)", "Oát (W)"],
    correct: 1,
  },
  {
    question: "Ký hiệu hóa học của nước là gì?",
    options: ["CO₂", "O₂", "H₂O"],
    correct: 2,
  },
  {
    question: "Bộ phận nào của cây thực hiện quang hợp chủ yếu?",
    options: ["Rễ", "Thân", "Lá"],
    correct: 2,
  },
  {
    question: "Chiến thắng Điện Biên Phủ diễn ra vào năm nào?",
    options: ["1954", "1945", "1975"],
    correct: 0,
  },
  {
    question: "Thủ đô của Việt Nam là gì?",
    options: ["Huế", "Hà Nội", "Đà Nẵng"],
    correct: 1,
  },
  {
    question: "CPU là viết tắt của cụm từ nào?",
    options: [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Program Utility",
    ],
    correct: 0,
  },
  {
    question: "Từ 'Apple' trong tiếng Anh có nghĩa là gì?",
    options: ["Quả cam", "Quả táo", "Quả lê"],
    correct: 1,
  },
  {
    question: "Công dân đủ bao nhiêu tuổi thì có quyền bầu cử ở Việt Nam?",
    options: ["16 tuổi", "18 tuổi", "21 tuổi"],
    correct: 1,
  },
];

export function FunQA({ onComplete, onBack, onNext }: FunQAProps) {
  const [currentQ, setCurrentQ] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [showWelcome, setShowWelcome] = useState(true)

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
        emojiBurst()
        onComplete()
      }
    }, 1500)
  }

  const handleSkip = () => {
    emojiBurst()
    onComplete()
  }

  // Welcome screen
  if (showWelcome) {
    return (
    <div className="relative">
      {/* Back and Next buttons */}
      <div className="absolute -top-2 left-0 right-0 z-50 flex justify-between px-4">
        {onBack && (
          <button
            onClick={onBack}
            className="flex items-center gap-1 rounded-full border border-primary/30 bg-background/90 px-4 py-2 text-sm font-semibold text-primary backdrop-blur-sm shadow-md transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            ← Back
          </button>
        )}
        {onNext && (
          <button
            onClick={() => {
              emojiBurst()
              onNext()
            }}
            className="flex items-center gap-1 rounded-full border border-secondary/30 bg-background/90 px-4 py-2 text-sm font-semibold text-secondary backdrop-blur-sm shadow-md transition hover:border-secondary hover:bg-secondary hover:text-secondary-foreground"
          >
            Next →
          </button>
        )}
      </div>

      <div className="relative flex min-h-[80vh] flex-col items-center justify-center px-4">
        <div className="w-full max-w-md text-center animate-pop-in">
          <Brain className="mx-auto mb-6 h-20 w-20 text-primary animate-float" />
          <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Hỏi Đáp Vui ✨
          </h2>
          <p className="mt-4 text-muted-foreground">
            Chị có vài câu hỏi nhỏ để kiểm tra kiến thức của em. Trả lời đúng để nhận quà nào!
          </p>

          <button
            onClick={() => setShowWelcome(false)}
            className="mx-auto mt-8 flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-display text-lg font-bold text-primary-foreground shadow-xl transition hover:scale-105"
          >
            Bắt đầu thôi!
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
      </div>
    )
  }

  return (
    <div className="relative">
      {/* Back and Next buttons */}
      <div className="absolute -top-2 left-0 right-0 z-50 flex justify-between px-4">
        {onBack && (
          <button
            onClick={onBack}
            className="flex items-center gap-1 rounded-full border border-primary/30 bg-background/90 px-4 py-2 text-sm font-semibold text-primary backdrop-blur-sm shadow-md transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            ← Back
          </button>
        )}
        {onNext && (
          <button
            onClick={() => {
              emojiBurst()
              onNext()
            }}
            className="flex items-center gap-1 rounded-full border border-secondary/30 bg-background/90 px-4 py-2 text-sm font-semibold text-secondary backdrop-blur-sm shadow-md transition hover:border-secondary hover:bg-secondary hover:text-secondary-foreground"
          >
            Next →
          </button>
        )}
      </div>

    <div className="relative flex min-h-[80vh] flex-col items-center justify-center px-4">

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

        {/* Action buttons */}
        <div className="mt-4 flex flex-col gap-3">
          {!showResult && (
            <button
              onClick={() => {
                if (currentQ >= QUESTIONS.length - 1) {
                  emojiBurst()
                  onComplete()
                } else {
                  setCurrentQ(currentQ + 1)
                  setSelected(null)
                  setShowResult(false)
                }
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-border bg-card px-6 py-3 font-semibold text-muted-foreground shadow transition hover:scale-105 hover:border-primary hover:text-primary"
            >
              Bỏ qua câu này
              <ChevronRight className="h-4 w-4" />
            </button>
          )}

          {showResult && currentQ < QUESTIONS.length - 1 && (
            <button
              onClick={() => {
                setCurrentQ(currentQ + 1)
                setSelected(null)
                setShowResult(false)
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-display text-lg font-bold text-primary-foreground shadow-xl transition hover:scale-105"
            >
              Câu tiếp theo
              <ChevronRight className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    </div>
    </div>
  )
}
