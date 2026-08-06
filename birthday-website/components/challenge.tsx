"use client"

import { useState } from "react"
import { Heart, Sparkles, Lock, ArrowRight, RotateCcw, PartyPopper, Trophy, Zap, ArrowLeft } from "lucide-react"
import Image from "next/image"

import rightGif1 from "@/public/assets/gif/right/good.gif"
import rightGif2 from "@/public/assets/gif/right/cattrend.gif"
import rightGif3 from "@/public/assets/gif/right/yayy.jpg"
import rightGif4 from "@/public/assets/gif/right/double_like.gif"
import rightGif5 from "@/public/assets/gif/right/fire.jpg"
import rightGif6 from "@/public/assets/gif/right/power.jpg"
import rightGif7 from "@/public/assets/gif/right/MEO.jpg"
import rightGif8 from "@/public/assets/gif/right/cute.jpg"
import wrongGif1 from "@/public/assets/gif/wrong/No.gif"
import wrongGif2 from "@/public/assets/gif/wrong/khinh.jpg"
import wrongGif3 from "@/public/assets/gif/wrong/joke.jpg"
import wrongGif4 from "@/public/assets/gif/wrong/head.jpg"
import wrongGif5 from "@/public/assets/gif/wrong/noo.jpg"
import wrongGif6 from "@/public/assets/gif/wrong/bad.gif"
import wrongGif7 from "@/public/assets/gif/wrong/bat_luc.jpg"
import wrongGif8 from "@/public/assets/gif/wrong/ok.jpg"

type Question = {
  question: string
  options: string[]
  correct: number
  wrongHint: string
  funFact?: string
  rightGif: string
  wrongGif: string
}

const QUESTIONS: Question[] = [
  {
    question: "Nếu tuổi 17 là một món ăn, nó sẽ là gì?",
    options: [
      "Cơm rang trứng",
      "Thập cẩm đầy topping",
      "Mì gói",
      "Salad rau muống"
    ],
    correct: 1,
    wrongHint: "Sai rồi! Tuổi 17 phải là món thập cẩm đầy topping, đủ màu sắc như cuộc sống tuổi này!",
    funFact: "Chính xác! Tuổi 17 là phiên bản 'full topping' của thanh xuân.",
    rightGif: rightGif1.src,
    wrongGif: wrongGif1.src
  },

  {
    question: "Điều đầu tiên cần làm trong ngày sinh nhật là gì?",
    options: [
      "Ngủ tiếp",
      "Ăn bánh kem",
      "Nhận thật nhiều lời chúc",
      "Đi học như bình thường"
    ],
    correct: 2,
    wrongHint: "Sai rồi! Sinh nhật là phải nhận thật nhiều lời chúc trước chứ!",
    funFact: "Mong hôm nay em sẽ nhận được thật nhiều điều tốt đẹp!",
    rightGif: rightGif2.src,
    wrongGif: wrongGif2.src
  },

  {
    question: "Nếu hôm nay được quyền lười một ngày thì em sẽ?",
    options: [
      "Ngủ cả ngày",
      "Ăn cả ngày",
      "Đi chơi cả ngày",
      "Vẫn cười thật tươi"
    ],
    correct: 3,
    wrongHint: "Sai! Dù làm gì thì nụ cười hôm nay vẫn là quan trọng nhất!",
    funFact: "Nụ cười của nhân vật chính luôn là đẹp nhất!",
    rightGif: rightGif3.src,
    wrongGif: wrongGif3.src
  },

  {
    question: "Tuổi 17 hợp với màu gì nhất?",
    options: [
      "Màu hồng hạnh phúc",
      "Màu xanh hy vọng",
      "Màu vàng rực rỡ",
      "Tất cả đều hợp"
    ],
    correct: 3,
    wrongHint: "Sai rồi! Tuổi 17 rực rỡ nên màu nào cũng hợp!",
    funFact: "Mong tuổi 17 của em sẽ đầy màu sắc.",
    rightGif: rightGif4.src,
    wrongGif: wrongGif4.src
  },

  {
    question: "Nếu được nhận một 'buff' cho tuổi 17 thì chọn gì?",
    options: [
      "+100 May mắn",
      "+100 Sức khỏe",
      "+100 Hạnh phúc",
      "Nhận tất cả"
    ],
    correct: 3,
    wrongHint: "Sai! Sinh nhật thì phải nhận full buff chứ!",
    funFact: "Chúc em nhận đủ may mắn, sức khỏe và hạnh phúc!",
    rightGif: rightGif5.src,
    wrongGif: wrongGif5.src
  },

  {
    question: "Điều khiến chiếc bánh sinh nhật ngon hơn là gì?",
    options: [
      "Nhiều kem",
      "Nhiều nến",
      "Ăn cùng người thân và bạn bè",
      "Bánh thật to"
    ],
    correct: 2,
    wrongHint: "Sai rồi! Điều tuyệt nhất là được ăn cùng những người mình yêu quý.",
    funFact: "Kỷ niệm đẹp luôn ngon hơn cả bánh kem.",
    rightGif: rightGif6.src,
    wrongGif: wrongGif6.src
  },

  {
    question: "Theo em, hôm nay ai là nhân vật chính?",
    options: [
      "ChatGPT",
      "Người tặng quà",
      "Em",
      "Chiếc bánh kem"
    ],
    correct: 2,
    wrongHint: "Sai rồi! Hôm nay spotlight thuộc về em!",
    funFact: "Chính xác! Hôm nay em là nhân vật chính.",
    rightGif: rightGif7.src,
    wrongGif: wrongGif7.src
  },

  {
    question: "Câu chúc nào dành cho tuổi 17 là tuyệt nhất?",
    options: [
      "Luôn vui vẻ",
      "Luôn mạnh khỏe",
      "Ước mơ đều thành hiện thực",
      "Tất cả những điều trên"
    ],
    correct: 3,
    wrongHint: "Sai rồi! Tất nhiên là phải có tất cả!",
    funFact: "Chúc em tuổi 17 luôn vui vẻ, mạnh khỏe và mọi điều mong muốn đều thành hiện thực!",
    rightGif: rightGif8.src,
    wrongGif: wrongGif8.src
  },

  {
    question: "Em có xứng đáng nhận món quà bí mật phía sau không?",
    options: [
      "Không",
      "Có, vì em dễ thương",
      "Có, vì hôm nay là sinh nhật em",
      "Có, vì em là người tuyệt vời"
    ],
    correct: 2,
    wrongHint: "Sai rồi! Chỉ cần hôm nay là sinh nhật em thì đã xứng đáng rồi!",
    funFact: "Chúc mừng! Món quà phía sau chính là dành cho em.",
    rightGif: rightGif1.src,
    wrongGif: wrongGif2.src
  }
];

function bigCheer() {
  // Không bắn emoji ở đây
}

export function Challenge({ onComplete, onBack, onNext }: { onComplete: () => void; onBack?: () => void; onNext?: () => void }) {
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [wrong, setWrong] = useState(false)
  const [showFunFact, setShowFunFact] = useState(false)
  const [score, setScore] = useState(0)
  const [showGif, setShowGif] = useState(false)

  const q = QUESTIONS[step]
  const total = QUESTIONS.length

  function handleSelect(i: number) {
    setSelected(i)
    setShowFunFact(false)
    setShowGif(false)
    if (i === q.correct) {
      setWrong(false)
      setScore((s) => s + 1)
    } else {
      setWrong(true)
    }
    setShowGif(true)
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
    setShowGif(false)
  }

  function reset() {
    setSelected(null)
    setWrong(false)
    setShowFunFact(false)
    setShowGif(false)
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
              bigCheer()
              onNext()
            }}
            className="flex items-center gap-1 rounded-full border border-secondary/30 bg-background/90 px-4 py-2 text-sm font-semibold text-secondary backdrop-blur-sm shadow-md transition hover:border-secondary hover:bg-secondary hover:text-secondary-foreground"
          >
            Next →
          </button>
        )}
      </div>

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
        {showGif && (
          <div className="flex justify-center">
            <div className="relative h-28 w-28 overflow-hidden rounded-xl shadow-lg">
              <Image
                src={wrong ? q.wrongGif : q.rightGif}
                alt={wrong ? "Sai rồi" : "Đúng rồi"}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          </div>
        )}
        {wrong && (
          <div className="mt-2 flex items-center justify-between gap-3 rounded-2xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {q.wrongHint}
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

        {/* Skip button */}
        {selected === null && step < total - 1 && (
          <button
            type="button"
            onClick={goToNext}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border-2 border-border bg-card px-6 py-3 font-semibold text-muted-foreground shadow transition hover:scale-[1.02] hover:border-primary hover:text-primary"
          >
            Bỏ qua câu này
          </button>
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
                Xem album kỷ niệm!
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
    </div>
  )
}
