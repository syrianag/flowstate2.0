"use client"

import { cn } from "@/lib/utils"

interface CapacityGaugeProps {
  capacity: number
  maxCapacity: number
  usedCapacity: number
}

export function CapacityGauge({
  capacity,
  maxCapacity,
  usedCapacity,
}: CapacityGaugeProps) {
  const percentage = Math.round((usedCapacity / maxCapacity) * 100)
  const remaining = maxCapacity - usedCapacity
  const isOverloaded = percentage > 85

  const circumference = 2 * Math.PI * 60
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Daily Capacity
        </h3>
        <span
          className={cn(
            "rounded-full px-2.5 py-0.5 text-xs font-medium",
            isOverloaded
              ? "bg-destructive/15 text-destructive"
              : "bg-primary/15 text-primary"
          )}
        >
          {isOverloaded ? "Near Limit" : "On Track"}
        </span>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative">
          <svg
            width="140"
            height="140"
            viewBox="0 0 140 140"
            className="-rotate-90"
          >
            <circle
              cx="70"
              cy="70"
              r="60"
              fill="none"
              stroke="hsl(var(--secondary))"
              strokeWidth="8"
            />
            <circle
              cx="70"
              cy="70"
              r="60"
              fill="none"
              stroke={
                isOverloaded
                  ? "hsl(var(--destructive))"
                  : "hsl(var(--primary))"
              }
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-700 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-foreground">
              {percentage}%
            </span>
            <span className="text-xs text-muted-foreground">used</span>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3">
          <div>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Energy Level</span>
              <span className="font-medium text-foreground">
                {capacity}/10
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-accent transition-all duration-500"
                style={{ width: `${capacity * 10}%` }}
              />
            </div>
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Focus Hours</span>
              <span className="font-medium text-foreground">
                {usedCapacity}h / {maxCapacity}h
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-secondary">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-500",
                  isOverloaded ? "bg-destructive" : "bg-primary"
                )}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
          <div className="rounded-lg bg-secondary/50 p-2.5">
            <p className="text-xs text-muted-foreground">
              <span className="font-medium text-foreground">
                {remaining}h remaining
              </span>{" "}
              of focused work today. Buffer of 1h included.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
