"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Sparkles, ArrowRight, ArrowLeft } from "lucide-react"

import hello1 from "@/public/assets/gif/Hello/hello1.jpg"
import hello2 from "@/public/assets/gif/Hello/hello2.jpg"
import hello3 from "@/public/assets/gif/Hello/hello3.jpg"
import hello4 from "@/public/assets/gif/Hello/hello4.jpg"
import hello5 from "@/public/assets/gif/Hello/hello5.jpg"
import hello6 from "@/public/assets/gif/Hello/hello6.jpg"
import hello7 from "@/public/assets/gif/Hello/hello7.jpg"

const HELLO_IMAGES = [
  hello1.src,
  hello2.src,
  hello3.src,
  hello4.src,
  hello5.src,
  hello6.src,
  hello7.src,
]

interface WelcomeIntroProps {
  onStart: () => void
  onBack?: () => void
}

export function WelcomeIntro({ onStart, onBack }: WelcomeIntroProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HELLO_IMAGES.length)
    }, 800)
    return () => clearInterval(interval)
  }, [])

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

      {/* Slideshow */}
      <div className="relative h-56 w-56 overflow-hidden rounded-2xl shadow-2xl ring-4 ring-primary/20 sm:h-64 sm:w-64">
        <div className="absolute inset-0 animate-fade-in">
          <Image
            src={HELLO_IMAGES[currentIndex]}
            alt={`Chào ${currentIndex + 1}`}
            fill
            className="object-cover"
            unoptimized
          />
        </div>
      </div>

      {/* Dot indicators */}
      <div className="flex gap-2">
        {HELLO_IMAGES.map((_, i) => (
          <div
            key={i}
            className={`h-2 w-2 rounded-full transition-all duration-300 ${
              i === currentIndex ? "bg-primary w-4" : "bg-muted"
            }`}
          />
        ))}
      </div>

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
