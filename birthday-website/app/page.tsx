"use client"

import { useState } from "react"
import { MusicPlayer } from "@/components/music-player"
import { CelebrationFlow } from "@/components/celebration-flow"
import type { Step } from "@/components/celebration-flow"

export default function Page() {
  const [currentStep, setCurrentStep] = useState<Step>("welcome")

  return (
    <main className="relative min-h-screen overflow-hidden">
      <MusicPlayer />

      <div
        className={`relative z-10 mx-auto flex min-h-screen flex-col items-center justify-center gap-10 px-4 py-20 ${
          currentStep === "gallery" ? "max-w-5xl" : "max-w-2xl"
        }`}
      >
        <section className="w-full">
          <CelebrationFlow 
            onStepChange={setCurrentStep} 
          />
        </section>

        <footer className="text-center text-sm text-muted-foreground">
          <p>Làm với tất cả yêu thương dành cho em</p>
        </footer>
      </div>
    </main>
  )
}
