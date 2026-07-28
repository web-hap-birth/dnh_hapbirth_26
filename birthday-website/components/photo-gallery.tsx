"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import { ArrowRight, ChevronLeft, ChevronRight, Images, X } from "lucide-react"
import { GALLERY_PHOTOS } from "@/lib/gallery-photos"

const ROTATES = ["-3deg", "2deg", "-2deg", "3deg", "-1deg", "2.5deg"]

export function PhotoGallery({ onComplete }: { onComplete?: () => void }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const closeLightbox = useCallback(() => setLightboxIndex(null), [])

  const goPrev = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? null : (i - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length,
    )
  }, [])

  const goNext = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % GALLERY_PHOTOS.length))
  }, [])

  useEffect(() => {
    if (lightboxIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox()
      if (e.key === "ArrowLeft") goPrev()
      if (e.key === "ArrowRight") goNext()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [lightboxIndex, closeLightbox, goPrev, goNext])

  const active = lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null

  return (
    <div className="flex w-full max-w-4xl flex-col items-center gap-8 animate-pop-in">
      <div className="text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
          <Images className="h-4 w-4" />
          Album kỷ niệm
        </div>
        <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
          Những khoảnh khắc xinh xắn
        </h2>
        <p className="mt-2 max-w-md text-muted-foreground text-balance">
          Vuốt xem từng tấm ảnh — bấm vào ảnh để phóng to nhé!
        </p>
      </div>

      <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4">
        {GALLERY_PHOTOS.map((photo, i) => (
          <button
            key={`${photo.src}-${i}`}
            type="button"
            onClick={() => setLightboxIndex(i)}
            className="animate-slide-up text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            style={{ animationDelay: `${Math.min(i * 0.06, 0.6)}s` }}
          >
            <figure
              className="group relative rounded-2xl bg-card p-2 pb-4 shadow-md ring-1 ring-border transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:ring-primary/50"
              style={{ transform: `rotate(${ROTATES[i % ROTATES.length]})` }}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
                <Image
                  src={photo.src}
                  alt={photo.caption ?? `Ảnh kỷ niệm ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 768px) 30vw, 22vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
              </div>
              {photo.caption && (
                <figcaption className="mt-2 line-clamp-2 px-1 text-center font-display text-xs text-muted-foreground sm:text-sm">
                  {photo.caption}
                </figcaption>
              )}
            </figure>
          </button>
        ))}
      </div>

      {onComplete && (
        <button
          type="button"
          onClick={onComplete}
          className="group flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-display text-lg font-bold text-primary-foreground shadow-xl transition hover:scale-105"
        >
          Xem phần kết
          <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
        </button>
      )}

      {active && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh phóng to"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
            aria-label="Đóng"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              goPrev()
            }}
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20 sm:left-4"
            aria-label="Ảnh trước"
          >
            <ChevronLeft className="h-8 w-8" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              goNext()
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20 sm:right-4"
            aria-label="Ảnh sau"
          >
            <ChevronRight className="h-8 w-8" />
          </button>
          <div
            className="relative max-h-[85vh] w-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/5] max-h-[85vh] w-full overflow-hidden rounded-2xl shadow-2xl sm:aspect-auto sm:h-[min(85vh,720px)]">
              <Image
                src={active.src}
                alt={active.caption ?? "Ảnh kỷ niệm"}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>
            {active.caption && (
              <p className="mt-4 text-center font-display text-lg text-white">{active.caption}</p>
            )}
            <p className="mt-1 text-center text-sm text-white/60">
              {lightboxIndex + 1} / {GALLERY_PHOTOS.length}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
