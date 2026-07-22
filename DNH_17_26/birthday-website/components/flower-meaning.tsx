"use client"

import { useState, useEffect } from "react"
import confetti from "canvas-confetti"
import { Flower2, Sparkles, ArrowRight, Heart } from "lucide-react"

type Flower = {
  name: string
  meaning: string
  color: string
  emoji: string
  description: string
}

const FLOWERS: Flower[] = [
  {
    name: "Hồng Đỏ",
    meaning: "Tình yêu nồng cháy",
    color: "#e63946",
    emoji: "🌹",
    description: "Hoa hồng đỏ tượng trưng cho tình yêu mãnh liệt, đam mê và sự lãng mạn. Gửi tặng hoa hồng đỏ như lời thổ lộ 'Anh/Yêu em hết mực'."
  },
  {
    name: "Hồng Phấn",
    meaning: "Tình yêu dịu dàng",
    color: "#ffb4a2",
    emoji: "🌸",
    description: "Hoa hồng phấn mang vẻ đẹp nhẹ nhàng, tinh khiết như tình yêu mới chớm nở, ngọt ngào và đáng yêu."
  },
  {
    name: "Hoa Lan",
    meaning: "Sự cao quý",
    color: "#9d4edd",
    emoji: "🌺",
    description: "Hoa lan tượng trưng cho vẻ đẹp sang trọng, sự thanh lịch và tình yêu hoàn hảo. Lan là biểu tượng của sự cao quý và trí tuệ."
  },
  {
    name: "Hoa Cẩm Chướng",
    meaning: "Tình yêu trong sáng",
    color: "#f72585",
    emoji: "💐",
    description: "Cẩm chướng mang ý nghĩa về tình yêu trong sáng, sự đắm say và lòng chung thủy. Màu sắc rực rỡ như tuổi 17 đầy sức sống."
  },
  {
    name: "Hoa Sen",
    meaning: "Sự thuần khiết",
    color: "#ff85a1",
    emoji: "🪷",
    description: "Hoa sen vươn lên từ bùn lầy nhưng vẫn thuần khiết, tượng trưng cho sức mạnh vượt qua nghịch cảnh và giữ được tâm hồn trong sáng."
  },
  {
    name: "Hoa Hướng Dương",
    meaning: "Sự lạc quan",
    color: "#ffd166",
    emoji: "🌻",
    description: "Hướng dương luôn hướng về ánh mặt trời, tượng trưng cho tinh thần lạc quan, niềm tin và hy vọng. Luôn nhìn về phía tương lai tươi sáng."
  },
  {
    name: "Hoa Baby",
    meaning: "Tình yêu thuần khiết",
    color: "#ffffff",
    emoji: "🤍",
    description: "Hoa baby trắng nhỏ xinh tượng trưng cho tình yêu thuần khiết, trong sáng và vĩnh cửu. Thường dùng trong các dịp đặc biệt ý nghĩa."
  },
]

export function FlowerMeaning({ onComplete }: { onComplete: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showContent, setShowContent] = useState(false)
  const [hasAnimated, setHasAnimated] = useState(false)

  const currentFlower = FLOWERS[currentIndex]

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300)
    return () => clearTimeout(timer)
  }, [currentIndex])

  useEffect(() => {
    if (!hasAnimated) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#ff85a1", "#ffd166", "#9d4edd", "#ff6b9d"],
      })
      setHasAnimated(true)
    }
  }, [hasAnimated])

  const handleNext = () => {
    setHasAnimated(false)
    if (currentIndex < FLOWERS.length - 1) {
      setShowContent(false)
      setTimeout(() => {
        setCurrentIndex(currentIndex + 1)
      }, 300)
    } else {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ["#ff85a1", "#ffd166", "#9d4edd", "#ff6b9d", "#4cc9f0"],
      })
      onComplete()
    }
  }

  return (
    <div className="relative w-full">
      {/* Header */}
      <div className="mb-8 text-center animate-bounce-in">
        <div className="mb-4 flex items-center justify-center gap-3">
          <Flower2 className="h-10 w-10 text-primary animate-wiggle" />
          <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Ý Nghĩa Hoa
          </h2>
          <Flower2 className="h-10 w-10 text-secondary animate-wiggle" style={{ animationDelay: "0.5s" }} />
        </div>
        <p className="text-muted-foreground">
          Khám phá vẻ đẹp và ý nghĩa của từng loài hoa
        </p>
      </div>

      {/* Progress dots */}
      <div className="mb-8 flex justify-center gap-2">
        {FLOWERS.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setHasAnimated(false)
              setShowContent(false)
              setCurrentIndex(i)
            }}
            className={`h-3 rounded-full transition-all duration-300 ${
              i === currentIndex
                ? "w-8 bg-primary"
                : "w-3 bg-muted hover:bg-primary/50"
            }`}
          />
        ))}
      </div>

      {/* Flower card */}
      <div
        className={`relative overflow-hidden rounded-3xl transition-all duration-500 ${
          showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {/* Background gradient */}
        <div
          className="absolute inset-0 rounded-3xl opacity-20"
          style={{
            background: `radial-gradient(circle at 30% 20%, ${currentFlower.color}40, transparent 50%),
                         radial-gradient(circle at 70% 80%, ${currentFlower.color}30, transparent 50%)`,
          }}
        />

        <div className="relative rounded-3xl border-2 border-border bg-card/80 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          {/* Flower header */}
          <div className="mb-6 flex flex-col items-center text-center">
            <span className="mb-4 text-7xl">{currentFlower.emoji}</span>
            <h3
              className="mb-2 font-display text-2xl font-extrabold sm:text-3xl"
              style={{ color: currentFlower.color }}
            >
              {currentFlower.name}
            </h3>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2">
              <Heart className="h-4 w-4 text-primary fill-primary" />
              <span className="font-display font-semibold text-primary">
                {currentFlower.meaning}
              </span>
            </span>
          </div>

          {/* Description */}
          <div className="mb-6 rounded-2xl bg-muted/50 p-4">
            <p className="text-pretty leading-relaxed text-foreground">
              {currentFlower.description}
            </p>
          </div>

          {/* Decorative flowers */}
          <div className="absolute -right-4 -top-4 opacity-30">
            <Flower2 className="h-20 w-20" style={{ color: currentFlower.color }} />
          </div>
          <div className="absolute -bottom-4 -left-4 opacity-30">
            <Sparkles className="h-16 w-16" style={{ color: currentFlower.color }} />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={handleNext}
          className="group flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-4 font-display text-lg font-bold text-primary-foreground shadow-xl transition-all hover:scale-105 hover:shadow-2xl sm:w-auto"
        >
          <span>{currentIndex < FLOWERS.length - 1 ? "Hoa tiếp theo" : "Hoàn thành!"}</span>
          <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
        </button>

        <div className="text-center text-sm text-muted-foreground">
          {currentIndex + 1} / {FLOWERS.length}
        </div>
      </div>
    </div>
  )
}
