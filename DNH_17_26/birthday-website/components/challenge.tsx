"use client"

import { useState } from "react"
import confetti from "canvas-confetti"
import { Heart, Sparkles, Lock, ArrowRight, RotateCcw, PartyPopper, Trophy, Zap } from "lucide-react"

type Question = {
  question: string
  options: string[]
  correct: number
  wrongHint: string
  funFact?: string
}

const QUESTIONS: Question[] = [
  {
    question: "Nếu tuổi 17 là một món ăn, nó sẽ là gì?",
    options: ["Cơm rang trứng", "Thập cẩm đầy topping", "Mì gói", "Salad rau muống"],
    correct: 1,
    wrongHint: "Sai rồi! Tuổi 17 phải là món thập cẩm đầy topping, đủ màu sắc như cuộc sống tuổi này!",
    funFact: "🎉 Đúng rồi! Tuổi 17 như một đĩa thập cẩm - có tất cả mọi thứ ngon nhất!"
  },
  {
    question: "Tính cách của tuổi 17 là gì nếu là một con vật?",
    options: ["Con mèo ngủ 20 tiếng", "Con sóc năng động", "Con gấu trúc hiếm", "Con cá vàng quên nhanh"],
    correct: 2,
    wrongHint: "Sai bét! Tuổi 17 đặc biệt như gấu trúc vậy - hiếm có và đáng yêu!",
    funFact: "🐼 Đúng vậy! Tuổi 17 đặc biệt và hiếm có như gấu trúc vậy!"
  },
  {
    question: "Nếu tuổi 17 là một bài hát, nó sẽ là?",
    options: ["Nhạc buồn thiu thiu", " EDM xập xình", "Ballad tình cảm", "Nhạc thiếu nhi"],
    correct: 1,
    wrongHint: "Sai! Tuổi 17 phải là EDM xập xình, bùng nổ năng lượng!",
    funFact: "🎧 Đúng rồi! Tuổi 17 phải xập xình như EDM vậy - bùng nổ năng lượng!"
  },
  {
    question: "Điều không thể thiếu trong sinh nhật tuổi 17?",
    options: ["Bánh kem", "Pháo hoa", "Cả hai luôn!", "Chỉ một lời chúc từ tim"],
    correct: 2,
    wrongHint: "Sai rồi! Phải là CẢ HAI chứ! Bánh kem VÀ pháo hoa mới đủ xịn!"
  },
  {
    question: "Nếu được ước một điều cho tuổi 17, cậu sẽ ước gì?",
    options: ["Thi rớt để nghỉ học", "Có 1000 tỷ", "Mãi xinh đẹp và hạnh phúc", "Biến mất 1 ngày"],
    correct: 2,
    wrongHint: "Sai! Đáp án đúng là mãi xinh đẹp và hạnh phúc! Điều ước đẹp nhất!",
    funFact: "✨ Ước mãi xinh đẹp và hạnh phúc - đó mới là điều ước đẹp nhất!"
  },
  {
    question: "Tuổi 17 có siêu năng lực, cậu chọn gì?",
    options: ["Đọc được suy nghĩ người khác", "Bay được", "Cười là mọi người vui theo", "Học gì cũng nhớ"],
    correct: 2,
    wrongHint: "Sai! Siêu năng lực của tuổi 17 phải là khiến mọi người VUI VẺ!"
  },
  {
    question: "Cậu có xứng đáng nhận món quà này không?",
    options: ["Không", "Có, vì tui dễ thương", "Có, vì hôm nay là sinh nhật tui!", "Có, vì tui là người tốt"],
    correct: 2,
    wrongHint: "Sai! Đáp án đúng là: CÓ, vì HÔM NAY LÀ SINH NHẬT CẬU!"
  },
]

function bigCheer() {
  confetti({
    particleCount: 80,
    spread: 90,
    origin: { y: 0.5 },
    colors: ["#ff5fa2", "#ffd166", "#4cc9f0", "#80ed99", "#c77dff"],
  })
}

export function Challenge({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [wrong, setWrong] = useState(false)
  const [showFunFact, setShowFunFact] = useState(false)
  const [score, setScore] = useState(0)

  const q = QUESTIONS[step]
  const total = QUESTIONS.length

  function handleSelect(i: number) {
    setSelected(i)
    setShowFunFact(false)
    if (i === q.correct) {
      setWrong(false)
      setScore((s) => s + 1)
    } else {
      setWrong(true)
    }
  }

  function handleNext() {
    if (selected !== q.correct) return
    bigCheer()

    if (q.funFact) {
      setShowFunFact(true)
      setTimeout(() => {
        if (step + 1 >= total) {
          onComplete()
        } else {
          goToNext()
        }
      }, 2000)
    } else {
      if (step + 1 >= total) {
        onComplete()
      } else {
        goToNext()
      }
    }
  }

  function goToNext() {
    setStep((s) => s + 1)
    setSelected(null)
    setWrong(false)
    setShowFunFact(false)
  }

  function reset() {
    setSelected(null)
    setWrong(false)
    setShowFunFact(false)
  }

  return (
    <div className="relative w-full animate-pop-in overflow-hidden rounded-3xl bg-gradient-to-br from-card via-card to-accent/10 p-6 shadow-2xl ring-2 ring-primary/20 sm:p-8">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-10 -top-10 opacity-20">
        <Sparkles className="h-40 w-40 text-primary" />
      </div>
      <div className="pointer-events-none absolute -bottom-10 -left-10 opacity-20">
        <PartyPopper className="h-32 w-32 text-secondary" />
      </div>

      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Lock className="h-5 w-5 text-primary" />
          <span className="font-display text-sm font-semibold uppercase tracking-widest text-primary">
            Trò chơi vui
          </span>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1">
          <Trophy className="h-4 w-4 text-primary" />
          <span className="font-display text-sm font-bold text-primary">
            {score} / {total}
          </span>
        </div>
      </div>

      {/* Progress bar with icons */}
      <div className="mb-6 flex items-center justify-center gap-1">
        {QUESTIONS.map((_, i) => (
          <div
            key={i}
            className={`h-3 rounded-full transition-all duration-500 ${
              i < step
                ? "w-8 bg-primary"
                : i === step
                  ? "w-8 bg-secondary animate-pulse"
                  : "w-3 bg-muted"
            }`}
          />
        ))}
      </div>

      {/* Question */}
      <div className="mb-6 text-center">
        <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-secondary/20 px-3 py-1 text-xs font-semibold text-secondary">
          <Zap className="h-3 w-3" />
          Câu {step + 1} / {total}
        </span>
        <p className="font-display text-xl font-bold leading-tight text-foreground text-balance sm:text-2xl">
          {q.question}
        </p>
      </div>

      {/* Options */}
      <div className="grid gap-3">
        {q.options.map((opt, i) => {
          const isSelected = selected === i
          const isCorrect = i === q.correct
          let style =
            "border-border/50 bg-background/80 text-foreground hover:border-primary hover:bg-primary/5"
          if (isSelected && isCorrect) {
            style = "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/30"
          } else if (isSelected && !isCorrect) {
            style = "border-destructive bg-destructive/10 text-destructive animate-shake"
          }
          return (
            <button
              key={i}
              type="button"
              onClick={() => handleSelect(i)}
              disabled={showFunFact}
              className={`group relative flex items-center justify-between rounded-2xl border-2 px-5 py-4 text-left font-medium transition-all duration-300 ${style}`}
            >
              <span className="flex items-center gap-3">
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  isSelected && isCorrect
                    ? "bg-white/20"
                    : isSelected && !isCorrect
                      ? "bg-destructive/20"
                      : "bg-muted group-hover:bg-primary/10"
                }`}>
                  {String.fromCharCode(65 + i)}
                </span>
                <span>{opt}</span>
              </span>
              {isSelected && isCorrect && (
                <Sparkles className="h-6 w-6 animate-bounce text-white" />
              )}
              {isSelected && !isCorrect && (
                <span className="text-xl">😢</span>
              )}
            </button>
          )
        })}
      </div>

      {/* Fun fact */}
      {showFunFact && (
        <div className="mt-4 animate-bounce-in rounded-2xl bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 p-4 text-center">
          <p className="font-display text-lg font-semibold text-foreground">
            {q.funFact}
          </p>
        </div>
      )}

      {/* Feedback */}
      <div className="mt-6 min-h-[2.5rem]">
        {wrong && (
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
            <span className="text-pretty">😄 {q.wrongHint}</span>
            <button
              type="button"
              onClick={reset}
              className="flex shrink-0 items-center gap-1.5 font-semibold text-destructive hover:underline"
            >
              <RotateCcw className="h-4 w-4" />
              Thử lại
            </button>
          </div>
        )}

        {selected === q.correct && !showFunFact && (
          <button
            type="button"
            onClick={handleNext}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-4 font-display text-lg font-bold text-primary-foreground shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl"
          >
            {step + 1 >= total ? (
              <>
                <Trophy className="h-5 w-5" />
                Nhận quà thôi!
              </>
            ) : (
              <>
                Câu tiếp theo
                <ArrowRight className="h-5 w-5" />
              </>
            )}
          </button>
        )}
      </div>
    </div>
  )
}
