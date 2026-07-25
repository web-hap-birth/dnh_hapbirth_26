"use client"

import { useEffect, useState } from "react"

interface Balloon {
  id: number
  x: number
  size: number
  color: string
  speed: number
  wobble: number
  wobbleSpeed: number
  rotation: number
  stringLength: number
}

const BALLOON_COLORS = [
  "#ff6b9d", "#ff8fab", "#ffd166", "#4cc9f0", "#90e0ef",
  "#80ed99", "#c77dff", "#f9c74f", "#90be6d", "#f94144"
]

export function FloatingBalloons() {
  const [balloons, setBalloons] = useState<Balloon[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const initialBalloons: Balloon[] = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 30 + 50,
      color: BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)],
      speed: Math.random() * 0.3 + 0.2,
      wobble: Math.random() * 20 - 10,
      wobbleSpeed: Math.random() * 0.02 + 0.01,
      rotation: Math.random() * 10 - 5,
      stringLength: Math.random() * 60 + 80,
    }))
    setBalloons(initialBalloons)

    let animationFrame: number
    let time = 0

    const animate = () => {
      time += 0.02
      setBalloons((prev) =>
        prev.map((balloon) => ({
          ...balloon,
          x: balloon.x + Math.sin(time * balloon.wobbleSpeed + balloon.id) * 0.1,
          wobble: balloon.wobble + Math.sin(time * balloon.wobbleSpeed * 10) * 0.5,
        }))
      )
      animationFrame = requestAnimationFrame(animate)
    }

    animate()
    return () => cancelAnimationFrame(animationFrame)
  }, [])

  if (!mounted) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {balloons.map((balloon) => (
        <div
          key={balloon.id}
          className="absolute transition-all duration-300"
          style={{
            left: `${balloon.x}%`,
            top: `${Math.sin(Date.now() * 0.001 * balloon.speed + balloon.id) * 5}%`,
            transform: `rotate(${balloon.rotation + balloon.wobble}deg)`,
          }}
        >
          {/* Balloon body */}
          <svg
            width={balloon.size}
            height={balloon.size * 1.2}
            viewBox="0 0 50 60"
            className="drop-shadow-lg"
          >
            <defs>
              <linearGradient id={`grad-${balloon.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={balloon.color} stopOpacity="1" />
                <stop offset="50%" stopColor={balloon.color} stopOpacity="0.8" />
                <stop offset="100%" stopColor={balloon.color} stopOpacity="0.6" />
              </linearGradient>
              <radialGradient id={`highlight-${balloon.id}`} cx="30%" cy="30%" r="50%">
                <stop offset="0%" stopColor="white" stopOpacity="0.4" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Balloon shape */}
            <ellipse
              cx="25"
              cy="22"
              rx="20"
              ry="22"
              fill={`url(#grad-${balloon.id})`}
            />
            <ellipse
              cx="25"
              cy="22"
              rx="20"
              ry="22"
              fill={`url(#highlight-${balloon.id})`}
            />
            {/* Knot */}
            <polygon
              points="22,44 25,48 28,44"
              fill={balloon.color}
            />
            {/* String */}
            <path
              d={`M 25 48 Q ${25 + balloon.wobble} ${48 + balloon.stringLength / 2} 25 ${48 + balloon.stringLength}`}
              stroke={balloon.color}
              strokeWidth="1.5"
              fill="none"
              opacity="0.7"
            />
          </svg>
        </div>
      ))}
    </div>
  )
}

interface FloatingHeartsProps {
  count?: number
}

export function FloatingHearts({ count = 15 }: FloatingHeartsProps) {
  const [hearts, setHearts] = useState<Array<{
    id: number
    x: number
    delay: number
    duration: number
    size: number
    color: string
  }>>([])

  useEffect(() => {
    const newHearts = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 10,
      duration: Math.random() * 10 + 15,
      size: Math.random() * 20 + 15,
      color: ["#ff6b9d", "#ff8fab", "#ffb3c6", "#ffd166"][Math.floor(Math.random() * 4)],
    }))
    setHearts(newHearts)
  }, [count])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-float-up"
          style={{
            left: `${heart.x}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
          }}
        >
          <svg
            width={heart.size}
            height={heart.size}
            viewBox="0 0 24 24"
            fill={heart.color}
            className="opacity-60"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </div>
      ))}
    </div>
  )
}
