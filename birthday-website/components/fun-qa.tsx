"use client"

import { useState } from "react"
import { Brain, PartyPopper, ChevronRight, ChevronLeft, ArrowRight } from "lucide-react"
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

const RIGHT_GIFS = [rightGif1.src, rightGif2.src, rightGif3.src, rightGif4.src, rightGif5.src, rightGif6.src, rightGif7.src, rightGif8.src]
const WRONG_GIFS = [wrongGif1.src, wrongGif2.src, wrongGif3.src, wrongGif4.src, wrongGif5.src, wrongGif6.src, wrongGif7.src, wrongGif8.src]

const getRandomGif = (isCorrect: boolean) => {
  const gifs = isCorrect ? RIGHT_GIFS : WRONG_GIFS
  return gifs[Math.floor(Math.random() * gifs.length)]
}

interface FunQAProps {
  onComplete: () => void
  onBack?: () => void
  onNext?: () => void
}

type Question = {
  question: string
  options: string[]
  correct: number
}

const QUESTIONS: Question[] = [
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
  const [showGif, setShowGif] = useState(false)
  const [randomGif, setRandomGif] = useState("")

  const question = QUESTIONS[currentQ]

  const handleAnswer = (index: number) => {
    const isCorrect = index === question.correct
    setSelected(index)
    setShowResult(true)
    setShowGif(true)
    setRandomGif(getRandomGif(isCorrect))

    setTimeout(() => {
      if (currentQ < QUESTIONS.length - 1) {
        setCurrentQ(currentQ + 1)
        setSelected(null)
        setShowResult(false)
        setShowGif(false)
        setRandomGif("")
      } else {
        onComplete()
      }
    }, 1500)
  }

  const handleSkip = () => {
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
            Hỏi Đáp Vui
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
            Hỏi Đáp Vui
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
        <div className="mt-6 flex flex-col items-center gap-2">
          {/* GIF feedback */}
          {showResult && randomGif && (
            <div className="relative h-28 w-28 overflow-hidden rounded-xl shadow-lg">
              <Image
                src={randomGif}
                alt={selected === question.correct ? "Đúng rồi" : "Sai rồi"}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          )}
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <PartyPopper className="h-5 w-5" />
            <span className="text-sm">
              {showResult ? "" : "Chọn câu trả lời của bạn"}
            </span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="mt-4 flex flex-col gap-3">
          {!showResult && (
            <button
              onClick={() => {
                if (currentQ >= QUESTIONS.length - 1) {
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
