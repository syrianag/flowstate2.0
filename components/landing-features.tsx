"use client"

import {
  Gauge,
  Timer,
  Brain,
  BatteryCharging,
} from "lucide-react"

const features = [
  {
    icon: BatteryCharging,
    title: "Morning Energy Check-In",
    description:
      "Start each day with a quick self-assessment. Rate your energy, sleep quality, and mood to set a realistic baseline for the day ahead.",
    color: "primary",
  },
  {
    icon: Gauge,
    title: "Capacity Gate",
    description:
      "Your available focus hours are calculated from your check-in. FlowState warns you before you overcommit and protects your limits.",
    color: "accent",
  },
  {
    icon: Timer,
    title: "Focus Timer",
    description:
      "Pomodoro-style sessions tied to specific tasks. Pick a duration, lock in, and track your deep work blocks throughout the day.",
    color: "primary",
  },
  {
    icon: Brain,
    title: "AI Task Shaper",
    description:
      "Describe a vague project and watch it break down into sequenced, actionable sub-tasks with time estimates and next actions.",
    color: "accent",
  },
]

export function LandingFeatures() {
  return (
    <section id="features" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Features
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold text-foreground md:text-4xl">
            Built to respect your limits
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-pretty leading-relaxed text-muted-foreground">
            Every feature in FlowState is designed to help you do your best work
            without pushing past what your body and mind can sustain.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative rounded-xl border border-border bg-card p-8 transition-colors hover:border-border/80 hover:bg-card/80"
            >
              <div
                className={`mb-5 flex h-11 w-11 items-center justify-center rounded-lg ${
                  feature.color === "primary"
                    ? "bg-primary/10 text-primary"
                    : "bg-accent/10 text-accent"
                }`}
              >
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
