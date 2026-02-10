"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface LandingHeroProps {
  onGetStarted: () => void
}

export function LandingHero({ onGetStarted }: LandingHeroProps) {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-20 text-center">
      {/* Subtle background glow */}
      <div
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: "600px",
          height: "400px",
          background:
            "radial-gradient(ellipse, hsl(var(--primary) / 0.08) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5">
          <span className="h-2 w-2 rounded-full bg-primary" />
          <span className="text-xs font-medium text-muted-foreground">
            Burnout-aware productivity
          </span>
        </div>

        <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl">
          Plan your day around{" "}
          <span className="text-primary">your energy</span>, not your ego
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-pretty leading-relaxed text-muted-foreground md:text-lg">
          FlowState is the daily planner that understands capacity. It gates
          your task load based on how you actually feel -- so you ship more
          without burning out.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button
            size="lg"
            onClick={onGetStarted}
            className="bg-primary px-8 text-primary-foreground hover:bg-primary/90"
          >
            Start for free
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => {
              document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })
            }}
            className="border-border text-foreground hover:bg-secondary"
          >
            See how it works
          </Button>
        </div>
      </div>

      {/* Stats bar */}
      <div className="relative z-10 mx-auto mt-24 grid w-full max-w-3xl grid-cols-3 divide-x divide-border rounded-xl border border-border bg-card p-6">
        {[
          { value: "73%", label: "Less overcommitment" },
          { value: "2.4x", label: "More focus hours" },
          { value: "89%", label: "Report less burnout" },
        ].map((stat) => (
          <div key={stat.label} className="flex flex-col items-center">
            <span className="text-2xl font-bold text-primary md:text-3xl">
              {stat.value}
            </span>
            <span className="mt-1 text-xs text-muted-foreground md:text-sm">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
