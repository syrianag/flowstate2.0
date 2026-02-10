"use client"

import { useState } from "react"
import {
  BatteryCharging,
  Gauge,
  ListTodo,
  Timer,
  Brain,
  ArrowRight,
  ArrowLeft,
  Check,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"

const steps = [
  {
    icon: Zap,
    title: "Welcome to FlowState",
    description:
      "FlowState is a burnout-aware daily planner built around one idea: your capacity changes every day. Instead of pushing through a fixed schedule, FlowState helps you plan realistically based on how you actually feel.",
    details: [
      "Every feature is designed to prevent overcommitment",
      "The app adapts to your energy, not the other way around",
      "Think of it as a planner that has your back",
    ],
    color: "primary",
  },
  {
    icon: BatteryCharging,
    title: "Step 1: Morning Check-In",
    description:
      "Each morning, FlowState will greet you with a quick check-in. You will rate three things:",
    details: [
      "Energy level -- slide from 1 (exhausted) to 10 (fully charged)",
      "Sleep quality -- how well you rested last night",
      "Mood -- your mental and emotional state right now",
    ],
    tip: "This takes about 15 seconds and determines your daily capacity. Be honest -- there is no wrong answer.",
    color: "primary",
  },
  {
    icon: Gauge,
    title: "Step 2: Your Capacity Gauge",
    description:
      "After your check-in, FlowState calculates your available focus hours for the day. This shows up as a circular gauge on your dashboard.",
    details: [
      "Green zone means you have plenty of capacity left",
      "Yellow is a warning that you are approaching your limit",
      "Red means you should stop adding tasks and rest",
    ],
    tip: "The gauge updates as you log focus sessions throughout the day.",
    color: "accent",
  },
  {
    icon: ListTodo,
    title: "Step 3: Add Tasks with Next Actions",
    description:
      "FlowState tasks are different. Every task requires a Next Action -- the very next concrete step you need to take. This removes ambiguity and makes it easy to start.",
    details: [
      "Set a title, priority, and estimated time",
      "Define the Next Action (e.g., 'Open the doc and write the intro paragraph')",
      "Watch the capacity bar to avoid overcommitting",
    ],
    tip: "If adding a task would push you over your capacity limit, FlowState will warn you.",
    color: "primary",
  },
  {
    icon: Timer,
    title: "Step 4: Focus Sessions",
    description:
      "When you are ready to work, hit Focus on any task. A Pomodoro-style timer helps you lock in for a set duration.",
    details: [
      "Choose from 15, 25, 45, or 60 minute sessions",
      "The timer shows a visual countdown ring",
      "Each completed session is logged and tracked",
    ],
    tip: "Focus sessions automatically deduct from your daily capacity so you always know where you stand.",
    color: "accent",
  },
  {
    icon: Brain,
    title: "Step 5: AI Task Shaper",
    description:
      "Got a big, vague project? Describe it in a sentence and the AI Task Shaper breaks it down into manageable, sequenced sub-tasks.",
    details: [
      "Each sub-task gets a next action and time estimate",
      "Tasks are ordered so you know exactly what to do first",
      "Add any of them straight to your task list",
    ],
    tip: "Perfect for when you are staring at a huge assignment and do not know where to start.",
    color: "primary",
  },
]

export function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0)
  const { completeOnboarding, user } = useAuth()
  const step = steps[currentStep]

  const isLast = currentStep === steps.length - 1

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6 py-12">
      <div className="w-full max-w-2xl">
        {/* Progress indicator */}
        <div className="mb-8 flex items-center justify-center gap-2">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === currentStep
                  ? "w-8 bg-primary"
                  : i < currentStep
                    ? "w-4 bg-primary/40"
                    : "w-4 bg-secondary"
              }`}
            />
          ))}
        </div>

        {/* Welcome message */}
        {currentStep === 0 && user && (
          <p className="mb-4 text-center text-sm text-accent">
            Hey {user.name}, let us show you around.
          </p>
        )}

        {/* Card */}
        <div className="rounded-2xl border border-border bg-card p-8 md:p-10">
          <div className="mb-6 flex items-center gap-4">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                step.color === "primary"
                  ? "bg-primary/10 text-primary"
                  : "bg-accent/10 text-accent"
              }`}
            >
              <step.icon className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">{step.title}</h2>
          </div>

          <p className="leading-relaxed text-muted-foreground">
            {step.description}
          </p>

          <ul className="mt-5 flex flex-col gap-3">
            {step.details.map((detail) => (
              <li key={detail} className="flex items-start gap-3">
                <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Check className="h-3 w-3 text-primary" />
                </div>
                <span className="text-sm leading-relaxed text-foreground">
                  {detail}
                </span>
              </li>
            ))}
          </ul>

          {step.tip && (
            <div className="mt-6 rounded-lg border border-border bg-secondary/30 px-4 py-3">
              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="font-semibold text-accent">Tip: </span>
                {step.tip}
              </p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            disabled={currentStep === 0}
            className="text-muted-foreground hover:text-foreground disabled:opacity-30"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>

          {isLast ? (
            <Button
              onClick={completeOnboarding}
              className="bg-primary px-6 text-primary-foreground hover:bg-primary/90"
            >
              Go to Dashboard
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={() =>
                setCurrentStep(Math.min(steps.length - 1, currentStep + 1))
              }
              className="bg-primary px-6 text-primary-foreground hover:bg-primary/90"
            >
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Skip option */}
        {!isLast && (
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={completeOnboarding}
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Skip intro and go to dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
