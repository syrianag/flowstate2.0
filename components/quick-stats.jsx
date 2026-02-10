"use client"

import { TrendingUp, Clock, Target, Flame } from "lucide-react"

const stats = [
  {
    label: "Streak",
    value: "7 days",
    icon: Flame,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    label: "Focus Today",
    value: "2.5h",
    icon: Clock,
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    label: "Completion",
    value: "85%",
    icon: Target,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    label: "Efficiency",
    value: "+12%",
    icon: TrendingUp,
    color: "text-accent",
    bg: "bg-accent/10",
  },
]

export function QuickStats() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl border border-border bg-card p-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">
              {stat.label}
            </span>
            <div
              className={`flex h-7 w-7 items-center justify-center rounded-lg ${stat.bg}`}
            >
              <stat.icon className={`h-3.5 w-3.5 ${stat.color}`} />
            </div>
          </div>
          <p className="mt-2 text-2xl font-bold text-foreground">
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  )
}
