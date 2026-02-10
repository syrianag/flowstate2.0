"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

interface LandingStepsProps {
  onGetStarted: () => void
}

const steps = [
  {
    step: "01",
    title: "Check in with yourself",
    description:
      "Each morning, FlowState asks how you slept, your energy level, and your mood. This takes under 30 seconds.",
  },
  {
    step: "02",
    title: "See your real capacity",
    description:
      "Based on your check-in, FlowState calculates how many focus hours you can sustain today. No guessing, no overcommitting.",
  },
  {
    step: "03",
    title: "Plan within your limits",
    description:
      "Add tasks, define next actions, and let the capacity gate keep you honest. If you are close to your limit, you will see a warning.",
  },
  {
    step: "04",
    title: "Focus and flow",
    description:
      "Start a focus session on your most important task. The timer tracks your deep work and logs your progress.",
  },
]

export function LandingSteps({ onGetStarted }: LandingStepsProps) {
  return (
    <section id="how-it-works" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            How It Works
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold text-foreground md:text-4xl">
            Four steps to sustainable productivity
          </h2>
        </div>

        <div className="mt-16 flex flex-col gap-8">
          {steps.map((s, i) => (
            <div key={s.step} className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-sm font-bold text-foreground">
                  {s.step}
                </div>
                {i < steps.length - 1 && (
                  <div className="mt-2 h-full w-px bg-border" />
                )}
              </div>
              <div className="pb-8">
                <h3 className="text-lg font-semibold text-foreground">
                  {s.title}
                </h3>
                <p className="mt-1 leading-relaxed text-muted-foreground">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button
            size="lg"
            onClick={onGetStarted}
            className="bg-primary px-8 text-primary-foreground hover:bg-primary/90"
          >
            Create your free account
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
