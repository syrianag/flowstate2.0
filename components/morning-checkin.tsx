"use client"

import { useState } from "react"
import { Sun, Moon, Coffee, Zap, Battery, BatteryLow } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface MorningCheckinProps {
  onComplete: (data: {
    energy: number
    sleep: string
    mood: string
  }) => void
  isOpen: boolean
}

const sleepOptions = [
  { value: "poor", label: "Poor", icon: BatteryLow, hours: "< 5h" },
  { value: "okay", label: "Okay", icon: Battery, hours: "5-6h" },
  { value: "good", label: "Good", icon: Coffee, hours: "6-7h" },
  { value: "great", label: "Great", icon: Moon, hours: "8h+" },
]

const moodOptions = [
  { value: "stressed", label: "Stressed" },
  { value: "neutral", label: "Neutral" },
  { value: "motivated", label: "Motivated" },
  { value: "energized", label: "Energized" },
]

export function MorningCheckin({ onComplete, isOpen }: MorningCheckinProps) {
  const [step, setStep] = useState(0)
  const [energy, setEnergy] = useState(5)
  const [sleep, setSleep] = useState("")
  const [mood, setMood] = useState("")

  if (!isOpen) return null

  const handleComplete = () => {
    onComplete({ energy, sleep, mood })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15">
            <Sun className="h-5 w-5 text-accent" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Morning Check-in
            </h2>
            <p className="text-sm text-muted-foreground">
              Step {step + 1} of 3
            </p>
          </div>
        </div>

        <div className="mb-2 flex gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={cn(
                "h-1 flex-1 rounded-full transition-colors",
                i <= step ? "bg-primary" : "bg-secondary"
              )}
            />
          ))}
        </div>

        <div className="min-h-[200px] py-6">
          {step === 0 && (
            <div>
              <h3 className="mb-4 text-base font-medium text-foreground">
                How is your energy level right now?
              </h3>
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Low</span>
                <span className="text-3xl font-bold text-primary">
                  {energy}
                </span>
                <span className="text-sm text-muted-foreground">High</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={energy}
                onChange={(e) => setEnergy(Number(e.target.value))}
                className="w-full accent-[hsl(84,81%,44%)]"
              />
              <div className="mt-4 flex items-center gap-2 rounded-lg bg-secondary/50 p-3">
                {energy <= 3 ? (
                  <BatteryLow className="h-4 w-4 text-destructive" />
                ) : energy <= 6 ? (
                  <Battery className="h-4 w-4 text-accent" />
                ) : (
                  <Zap className="h-4 w-4 text-primary" />
                )}
                <p className="text-xs text-muted-foreground">
                  {energy <= 3
                    ? "Recovery mode recommended. We'll keep tasks light today."
                    : energy <= 6
                      ? "Moderate energy. We'll plan a balanced schedule."
                      : "High energy detected. Let's make the most of it!"}
                </p>
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h3 className="mb-4 text-base font-medium text-foreground">
                How did you sleep last night?
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {sleepOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setSleep(option.value)}
                    className={cn(
                      "flex flex-col items-center gap-2 rounded-xl border p-4 transition-all",
                      sleep === option.value
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border bg-secondary/30 text-muted-foreground hover:border-muted-foreground"
                    )}
                  >
                    <option.icon className="h-5 w-5" />
                    <span className="text-sm font-medium">{option.label}</span>
                    <span className="text-xs opacity-60">{option.hours}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 className="mb-4 text-base font-medium text-foreground">
                How are you feeling today?
              </h3>
              <div className="flex flex-col gap-2">
                {moodOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setMood(option.value)}
                    className={cn(
                      "rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all",
                      mood === option.value
                        ? "border-accent bg-accent/10 text-foreground"
                        : "border-border bg-secondary/30 text-muted-foreground hover:border-muted-foreground"
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-between">
          <Button
            variant="ghost"
            onClick={() => setStep(Math.max(0, step - 1))}
            disabled={step === 0}
            className="text-muted-foreground"
          >
            Back
          </Button>
          {step < 2 ? (
            <Button
              onClick={() => setStep(step + 1)}
              disabled={step === 1 && !sleep}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Continue
            </Button>
          ) : (
            <Button
              onClick={handleComplete}
              disabled={!mood}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Start My Day
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
