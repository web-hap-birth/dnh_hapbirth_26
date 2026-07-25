"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Music, Volume2, VolumeX } from "lucide-react"

// Happy Birthday melody as [note, beats]
const FREQ: Record<string, number> = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
}

const MELODY: Array<[string, number]> = [
  ["G4", 0.75], ["G4", 0.25], ["A4", 1], ["G4", 1], ["C5", 1], ["B4", 2],
  ["G4", 0.75], ["G4", 0.25], ["A4", 1], ["G4", 1], ["D5", 1], ["C5", 2],
  ["G4", 0.75], ["G4", 0.25], ["G5", 1], ["E5", 1], ["C5", 1], ["B4", 1], ["A4", 2],
  ["F5", 0.75], ["F5", 0.25], ["E5", 1], ["C5", 1], ["D5", 1], ["C5", 2],
]

export function MusicPlayer() {
  const [playing, setPlaying] = useState(false)
  const ctxRef = useRef<AudioContext | null>(null)
  const timeoutsRef = useRef<number[]>([])

  const stop = useCallback(() => {
    timeoutsRef.current.forEach((t) => clearTimeout(t))
    timeoutsRef.current = []
    setPlaying(false)
  }, [])

  const playMelody = useCallback(() => {
    let ctx = ctxRef.current
    if (!ctx) {
      ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
      ctxRef.current = ctx
    }
    if (ctx.state === "suspended") ctx.resume()

    const tempo = 0.42 // seconds per beat
    let when = ctx.currentTime + 0.1
    const schedule: number[] = []

    const playOnce = (startTime: number) => {
      let t = startTime
      MELODY.forEach(([note, beats]) => {
        const dur = beats * tempo
        const freq = FREQ[note] ?? 440
        const osc = ctx!.createOscillator()
        const gain = ctx!.createGain()
        osc.type = "triangle"
        osc.frequency.value = freq
        gain.gain.setValueAtTime(0.0001, t)
        gain.gain.exponentialRampToValueAtTime(0.22, t + 0.04)
        gain.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.92)
        osc.connect(gain).connect(ctx!.destination)
        osc.start(t)
        osc.stop(t + dur)
        t += dur
      })
      return t
    }

    const end = playOnce(when)
    // loop
    const loopMs = (end - ctx.currentTime) * 1000
    const id = window.setTimeout(() => {
      if (ctxRef.current) playMelody()
    }, loopMs + 800)
    schedule.push(id)
    timeoutsRef.current = schedule
    setPlaying(true)
  }, [])

  const toggle = useCallback(() => {
    if (playing) stop()
    else playMelody()
  }, [playing, stop, playMelody])

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((t) => clearTimeout(t))
      ctxRef.current?.close()
    }
  }, [])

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
