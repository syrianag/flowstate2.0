"use client"

import { useState, useEffect, useCallback } from "react"
import { Play, Pause, RotateCcw, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface FocusTimerProps {
  activeTask?: { id: string; title: string; nextAction: string } | null
  onSessionComplete: (minutes: number) => void
}

const PRESET_DURATIONS = [15, 25, 45, 60]

export function FocusTimer({ activeTask, onSessionComplete }: FocusTimerProps) {
  const [duration, setDuration] = useState(25)
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [sessionsCompleted, setSessions] = useState(0)

  const totalSeconds = duration * 60
  const progress = ((totalSeconds - timeLeft) / totalSeconds) * 100
  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const circumference = 2 * Math.PI * 70
  const strokeDashoffset = circumference - (progress / 100) * circumference

  const handleComplete = useCallback(() => {
    setIsRunning(false)
    setSessions((s) => s + 1)
    onSessionComplete(duration)
    setTimeLeft(duration * 60)
  }, [duration, onSessionComplete])

  useEffect(() => {
    if (!isRunning) return
    if (timeLeft <= 0) {
      handleComplete()
      return
    }
    const interval = setInterval(() => {
      setTimeLeft((t) => t - 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [isRunning, timeLeft, handleComplete])

  const toggleTimer = () => {
    setIsRunning(!isRunning)
  }

  const resetTimer = () => {
    setIsRunning(false)
    setTimeLeft(duration * 60)
  }

  const selectDuration = (mins: number) => {
    if (isRunning) return
    setDuration(mins)
    setTimeLeft(mins * 60)
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Focus Timer
        </h3>
        <div className="flex items-center gap-1.5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-2 w-2 rounded-full transition-colors",
                i < sessionsCompleted ? "bg-primary" : "bg-secondary"
              )}
            />
          ))}
        </div>
      </div>

      {activeTask && (
        <div className="mb-5 rounded-lg border border-accent/20 bg-accent/5 p-3">
          <p className="text-xs font-medium text-accent">Currently focusing on</p>
          <p className="mt-0.5 text-sm font-medium text-foreground">
            {activeTask.title}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Next: {activeTask.nextAction}
          </p>
        </div>
      )}

      <div className="flex flex-col items-center">
        <div className="relative mb-6">
          <svg width="160" height="160" viewBox="0 0 160 160" className="-rotate-90">
            <circle
              cx="80"
              cy="80"
              r="70"
              fill="none"
              stroke="hsl(var(--secondary))"
              strokeWidth="6"
            />
            <circle
              cx="80"
              cy="80"
              r="70"
              fill="none"
              stroke={isRunning ? "hsl(var(--turquoise))" : "hsl(var(--primary))"}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-linear"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold tabular-nums text-foreground">
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </span>
            <span className="mt-1 text-xs text-muted-foreground">
              {isRunning ? "focusing..." : "ready"}
            </span>
          </div>
        </div>

        <div className="mb-5 flex gap-2">
          {PRESET_DURATIONS.map((mins) => (
            <button
              key={mins}
              type="button"
              onClick={() => selectDuration(mins)}
              disabled={isRunning}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                duration === mins
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:text-foreground",
                isRunning && "cursor-not-allowed opacity-50"
              )}
            >
              {mins}m
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Button
            size="icon"
            variant="outline"
            onClick={resetTimer}
            className="h-10 w-10 border-border text-muted-foreground hover:text-foreground bg-transparent"
          >
            <RotateCcw className="h-4 w-4" />
            <span className="sr-only">Reset timer</span>
          </Button>
          <Button
            onClick={toggleTimer}
            className={cn(
              "h-12 w-12 rounded-full",
              isRunning
                ? "bg-accent text-accent-foreground hover:bg-accent/90"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            )}
          >
            {isRunning ? (
              <Pause className="h-5 w-5" />
            ) : (
              <Play className="h-5 w-5 ml-0.5" />
            )}
            <span className="sr-only">{isRunning ? "Pause" : "Start"}</span>
          </Button>
          <Button
            size="icon"
            variant="outline"
            onClick={handleComplete}
            disabled={!isRunning}
            className="h-10 w-10 border-border text-muted-foreground hover:text-primary disabled:opacity-30 bg-transparent"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span className="sr-only">Complete session</span>
          </Button>
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          {sessionsCompleted} sessions completed today
        </p>
      </div>
    </div>
  )
}
