"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Music, Volume2, VolumeX } from "lucide-react"

const BIRTHDAY_SONG = "/assets/audio/Mùa Thu Cho Em - Trinh - Chang.mp3"

export function MusicPlayer() {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    audioRef.current = new Audio(BIRTHDAY_SONG)
    audioRef.current.loop = true
    audioRef.current.volume = 0.4

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  const toggle = useCallback(() => {
    if (!audioRef.current) return

    if (playing) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(console.error)
    }
    setPlaying(!playing)
  }, [playing])

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? "Tắt nhạc" : "Bật nhạc sinh nhật"}
      className="fixed right-4 top-4 z-50 flex items-center gap-2 rounded-full bg-card/90 px-4 py-2 text-sm font-semibold text-foreground shadow-lg ring-1 ring-border backdrop-blur transition hover:scale-105"
    >
      {playing ? (
        <Volume2 className="h-4 w-4 text-primary animate-wiggle" />
      ) : (
        <VolumeX className="h-4 w-4 text-muted-foreground" />
      )}
      <Music className="h-4 w-4 text-primary" />
      <span className="hidden sm:inline">{playing ? "Đang phát" : "Bật nhạc"}</span>
    </button>
  )
}
