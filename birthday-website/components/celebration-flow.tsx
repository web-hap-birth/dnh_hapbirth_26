"use client"

import { useState } from "react"
import { WelcomeIntro } from "@/components/welcome-intro"
import { Challenge } from "@/components/challenge"
import { WishReveal } from "@/components/wish-reveal"
import { PhotoGallery } from "@/components/photo-gallery"
import { FinalBirthday } from "@/components/final-birthday"
import { FunQA } from "@/components/fun-qa"
import { GuessGift } from "@/components/guess-gift"

export type Step = "welcome" | "qa" | "guess" | "wish" | "gallery" | "challenge" | "final"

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
    return <FunQA onComplete={() => handleStepChange("guess")} />
  }

  if (step === "guess") {
    return <GuessGift onComplete={() => handleStepChange("wish")} />
  }

  if (step === "wish") {
    return <WishReveal name={name} onComplete={() => handleStepChange("challenge")} />
  }

  if (step === "challenge") {
    return <Challenge onComplete={() => handleStepChange("gallery")} />
  }

  if (step === "gallery") {
    return <PhotoGallery onComplete={() => handleStepChange("final")} />
  }

  return <FinalBirthday name={name} />
}
