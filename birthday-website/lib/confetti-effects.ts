"use client"

import { useCallback } from "react"
import confetti, { Options } from "canvas-confetti"

const COLORS = ["#ff6b9d", "#ffd166", "#4cc9f0", "#90e0ef", "#ff8fab", "#80ed99", "#c77dff"]

// Side burst confetti
export function sideBurst() {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { x: 0, y: 0.5 },
    colors: COLORS,
    startVelocity: 45,
    gravity: 0.8,
    drift: 0,
    scalar: 1.2,
  })
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { x: 1, y: 0.5 },
    colors: COLORS,
    startVelocity: 45,
    gravity: 0.8,
    drift: 0,
    scalar: 1.2,
  })
}

// Celebration burst with hearts
export function heartBurst() {
  const defaults = {
    spread: 360,
    ticks: 100,
    gravity: 0,
    decay: 0.94,
    startVelocity: 30,
    colors: ["#ff6b9d", "#ff8fab", "#ffb3c6", "#ffd166"],
  }

  const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min

  confetti({
    ...defaults,
    particleCount: 40,
    scalar: 2,
    shapes: ["circle"],
    origin: { x: randomInRange(0.2, 0.4), y: randomInRange(0.3, 0.5) },
  })
  confetti({
    ...defaults,
    particleCount: 35,
    scalar: 3,
    shapes: ["circle"],
    origin: { x: randomInRange(0.6, 0.8), y: randomInRange(0.3, 0.5) },
  })
}

// Realistic candle flame confetti
export function flameBurst() {
  const colors = ["#ff9f43", "#ffc048", "#ffd166", "#fff3cd", "#ff6b6b"]
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { x: 0.5, y: 0.6 },
        colors,
        startVelocity: 35,
        gravity: 0.6,
        scalar: 1.1,
        drift: (Math.random() - 0.5) * 0.5,
      })
    }, i * 200)
  }
}

// Star shower confetti
export function starShower() {
  const options: Options = {
    particleCount: 150,
    spread: 100,
    origin: { x: 0.5, y: 0 },
    colors: ["#ffd166", "#fff3cd", "#ffec99", "#ffe066"],
    startVelocity: 45,
    gravity: 0.3,
    scalar: 0.9,
    ticks: 300,
  }
  confetti(options)
}

// Big final celebration
export function bigCelebration() {
  const duration = 3000
  const animationEnd = Date.now() + duration
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, colors: COLORS }

  const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min

  const interval = setInterval(() => {
    const timeLeft = animationEnd - Date.now()
    if (timeLeft <= 0) return clearInterval(interval)

    const particleCount = 50 * (timeLeft / duration)
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
    })
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
    })
  }, 250)
}

// Emoji confetti
export function emojiBurst() {
  const emojis = ["🎉", "🎊", "🎈", "🎁", "✨", "💖", "🌟"]
  const canvas = document.createElement("canvas")
  canvas.width = 100
  canvas.height = 100
  const ctx = canvas.getContext("2d")
  if (!ctx) return

  emojis.forEach((emoji, i) => {
    ctx.clearRect(0, 0, 100, 100)
    ctx.font = "60px Arial"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText(emoji, 50, 50)

    const imageData = ctx.getImageData(0, 0, 100, 100)
    confetti({
      particleCount: 20,
      spread: 60,
      origin: {
        x: 0.2 + (i * 0.1),
        y: 0.4 + (Math.random() * 0.2)
      },
      colors: ["#ff6b9d", "#ffd166", "#4cc9f0"],
      shapes: [imageData as unknown as HTMLImageElement],
      scalar: 1.5,
      ticks: 200,
    })
  })
}
