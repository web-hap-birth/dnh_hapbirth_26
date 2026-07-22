"use client"

import { Cake, Brain, Heart, Sparkles, PartyPopper, Flower2 } from "lucide-react"

type Step = "welcome" | "flowers" | "intro" | "wish" | "challenge" | "final"

interface ProgressIndicatorProps {
  currentStep: Step
}

const STEPS: { id: Step; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "welcome", label: "Chào mừng", icon: Sparkles },
  { id: "flowers", label: "Ý nghĩa hoa", icon: Flower2 },
  { id: "intro", label: "Thắp nến", icon: Cake },
  { id: "wish", label: "Lời chúc", icon: Heart },
  { id: "challenge", label: "Thử thách", icon: Brain },
  { id: "final", label: "Kết thúc", icon: PartyPopper },
]

export function ProgressIndicator({ currentStep }: ProgressIndicatorProps) {
  const currentIndex = STEPS.findIndex((s) => s.id === currentStep)

  return (
    <div className="fixed left-1/2 top-6 z-50 -translate-x-1/2">
      <div className="flex items-center gap-1 rounded-full bg-card/90 px-4 py-2 shadow-lg ring-1 ring-border backdrop-blur">
        {STEPS.map((step, index) => {
          const isActive = index === currentIndex
          const isCompleted = index < currentIndex
          const Icon = step.icon

          return (
            <div key={step.id} className="flex items-center">
              <div
                className={`relative flex items-center justify-center rounded-full p-2 transition-all duration-300 ${
                  isActive
                    ? "scale-110 bg-primary text-primary-foreground shadow-md"
                    : isCompleted
                      ? "bg-accent/20 text-accent"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {isActive && (
                  <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-medium text-foreground">
                    {step.label}
                  </span>
                )}
              </div>
              {index < STEPS.length - 1 && (
                <div
                  className={`mx-1 h-0.5 w-4 transition-all duration-300 ${
                    isCompleted ? "bg-accent" : "bg-muted"
                  }`}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
