"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Images, Sparkles, ArrowRight, ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react"
import { memoryFlashcard, memoryPhotos } from "@/data/memory-photos"
import { emojiBurst } from "@/lib/confetti-effects"

const SLIDE_MS = 3200
const FADE_MS = 450

function cheer() {
  emojiBurst()
}

export function MemoryGallery({ onComplete, onBack, onNext }: { onComplete: () => void; onBack?: () => void; onNext?: () => void }) {
  const [phase, setPhase] = useState<"slideshow" | "flashcard">("slideshow")
  const [index, setIndex] = useState(0)
  const [fadeIn, setFadeIn] = useState(true)

  const photos = memoryPhotos ?? []

  useEffect(() => {
    if (phase !== "slideshow") return

    const advance = () => {
      setFadeIn(false)
      window.setTimeout(() => {
        setIndex((i) => {
          const next = i + 1
          if (next >= photos.length) {
            cheer()
            setPhase("flashcard")
            setIndex(0)
            return 0
          }
          return next
        })
        setFadeIn(true)
      }, FADE_MS)
    }

    const id = window.setInterval(advance, SLIDE_MS)
    return () => window.clearInterval(id)
  }, [phase, photos.length])

  const photo = photos[index]
  const isFirst = index === 0
  const isLast = index === photos.length - 1
  const progress =
    phase === "slideshow"
      ? ((index + 1) / photos.length) * 100
      : ((index + 1) / photos.length) * 100

  function goPrev() {
    if (isFirst) return
    setFadeIn(false)
    window.setTimeout(() => {
      setIndex((i) => i - 1)
      setFadeIn(true)
    }, FADE_MS)
  }

  function goNext() {
    if (isLast) return
    setFadeIn(false)
    window.setTimeout(() => {
      setIndex((i) => i + 1)
      setFadeIn(true)
    }, FADE_MS)
  }

  function skipToFlashcard() {
    cheer()
    setIndex(0)
    setFadeIn(true)
    setPhase("flashcard")
  }

  if (phase === "slideshow") {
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
                cheer()
                onNext()
              }}
              className="flex items-center gap-1 rounded-full border border-secondary/30 bg-background/90 px-4 py-2 text-sm font-semibold text-secondary backdrop-blur-sm shadow-md transition hover:border-secondary hover:bg-secondary hover:text-secondary-foreground"
            >
              Next →
            </button>
          )}
        </div>

      <div className="relative flex w-full flex-col items-center gap-6 animate-pop-in">

        <div className="flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-accent-foreground shadow">
          <Images className="h-4 w-4" />
          Album kỷ niệm
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Đang xem lại những khoảnh khắc đẹp… ({index + 1} / {photos.length})
        </p>

        <div className="h-1.5 w-full max-w-md overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div
          className={`relative w-full max-w-md transition-all duration-500 ${
            fadeIn ? "scale-100 opacity-100" : "scale-[0.97] opacity-0"
          }`}
        >
          <figure className="overflow-hidden rounded-3xl bg-card p-3 shadow-2xl ring-2 ring-primary/20">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-muted">
              <Image
                src={photo.src}
                alt={photo.caption}
                fill
                sizes="(max-width: 768px) 90vw, 28rem"
                className="object-cover"
                priority={index === 0}
              />
            </div>
            <figcaption className="mt-4 text-center font-display text-lg font-semibold text-foreground">
              {photo.caption}
            </figcaption>
          </figure>
        </div>

        <button
          type="button"
          onClick={skipToFlashcard}
          className="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Bỏ qua slideshow
        </button>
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
              cheer()
              onNext()
            }}
            className="flex items-center gap-1 rounded-full border border-secondary/30 bg-background/90 px-4 py-2 text-sm font-semibold text-secondary backdrop-blur-sm shadow-md transition hover:border-secondary hover:bg-secondary hover:text-secondary-foreground"
          >
            Next →
          </button>
        )}
      </div>

      <div className="relative flex w-full flex-col items-center gap-6 animate-pop-in">
      <div className="text-center">
        <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
          {memoryFlashcard.title}
        </span>
        <h2 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
          {photo.caption}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {memoryFlashcard.subtitle} · {index + 1} / {photos.length}
        </p>
      </div>

      <div
        className={`relative w-full max-w-md transition-all duration-500 ${
          fadeIn ? "scale-100 opacity-100" : "scale-[0.97] opacity-0"
        }`}
      >
        <figure className="overflow-hidden rounded-3xl bg-card p-3 shadow-2xl ring-2 ring-secondary/30">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-muted">
            <Image
              src={photo.src}
              alt={photo.caption}
              fill
              sizes="(max-width: 768px) 90vw, 28rem"
              className="object-cover"
            />
          </div>
        </figure>
      </div>

      <div className="flex w-full max-w-md items-center justify-between gap-3">
        <button
          type="button"
          onClick={goPrev}
          disabled={isFirst}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-border bg-card px-4 py-3 font-display text-sm font-bold text-foreground shadow-md transition hover:border-primary hover:bg-primary/5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border disabled:hover:bg-card"
        >
          <ChevronLeft className="h-5 w-5" />
          {memoryFlashcard.prevLabel}
        </button>
        <button
          type="button"
          onClick={goNext}
          disabled={isLast}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-border bg-card px-4 py-3 font-display text-sm font-bold text-foreground shadow-md transition hover:border-primary hover:bg-primary/5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border disabled:hover:bg-card"
        >
          {memoryFlashcard.nextLabel}
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {isLast && (
        <button
          type="button"
          onClick={onComplete}
          className="group flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-display text-lg font-bold text-primary-foreground shadow-xl transition hover:scale-105"
        >
          Bước tiếp nè
          <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
        </button>
      )}
    </div>
    </div>
  )
}
