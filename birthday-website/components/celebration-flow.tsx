"use client"

import { useState } from "react"
import { WelcomeIntro } from "@/components/welcome-intro"
import { Challenge } from "@/components/challenge"
import { FinalBirthday } from "@/components/final-birthday"
import { FunQA } from "@/components/fun-qa"
import { GuessGift } from "@/components/guess-gift"
import { MemoryGallery } from "@/components/memory-gallery"

export type Step = "welcome" | "qa" | "guess" | "wish" | "challenge" | "memories" | "final"

interface CelebrationFlowProps {
  name?: string
  onStepChange?: (step: Step) => void
}

export function CelebrationFlow({ name, onStepChange }: CelebrationFlowProps) {
  const [step, setStep] = useState<Step>("welcome")

  const handleStepChange = (newStep: Step) => {
    setStep(newStep)
    onStepChange?.(newStep)
  }

  if (step === "welcome") {
    return <WelcomeIntro onStart={() => handleStepChange("qa")} />
  }

  if (step === "qa") {
    return <FunQA onComplete={() => handleStepChange("guess")} onBack={() => handleStepChange("welcome")} onNext={() => handleStepChange("guess")} />
  }

  if (step === "guess") {
    return <GuessGift onComplete={() => handleStepChange("wish")} onBack={() => handleStepChange("qa")} onNext={() => handleStepChange("wish")} />
  }

  if (step === "wish") {
    return <Challenge onComplete={() => handleStepChange("memories")} onBack={() => handleStepChange("guess")} onNext={() => handleStepChange("memories")} />
  }

  if (step === "memories") {
    return <MemoryGallery onComplete={() => handleStepChange("final")} onBack={() => handleStepChange("wish")} onNext={() => handleStepChange("final")} />
  }

  if (step === "final") {
    return <FinalBirthday name={name} onBack={() => handleStepChange("memories")} />
  }

  return <FinalBirthday name={name} />
}
