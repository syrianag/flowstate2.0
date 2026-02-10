"use client"

import { useState } from "react"
import { Brain, Sparkles, Send, ChevronRight, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

interface GeneratedTask {
  title: string
  nextAction: string
  estimatedTime: string
}

const sampleBreakdowns: Record<string, GeneratedTask[]> = {
  default: [
    {
      title: "Research and gather references",
      nextAction: "Search for 3 relevant academic papers",
      estimatedTime: "45 min",
    },
    {
      title: "Create outline document",
      nextAction: "Write bullet-point structure for each section",
      estimatedTime: "30 min",
    },
    {
      title: "Draft introduction paragraph",
      nextAction: "Write the opening hook sentence",
      estimatedTime: "25 min",
    },
    {
      title: "Review and revise",
      nextAction: "Read aloud and check for clarity",
      estimatedTime: "20 min",
    },
  ],
}

export function AITaskShaper() {
  const [input, setInput] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [breakdown, setBreakdown] = useState<GeneratedTask[]>([])
  const [hasGenerated, setHasGenerated] = useState(false)

  const handleGenerate = () => {
    if (!input.trim()) return
    setIsGenerating(true)
    setTimeout(() => {
      setBreakdown(sampleBreakdowns.default)
      setIsGenerating(false)
      setHasGenerated(true)
    }, 1500)
  }

  const quickPrompts = [
    "Write my thesis proposal",
    "Prepare for job interview",
    "Complete assignment by Friday",
    "Organize study materials",
  ]

  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center gap-3 border-b border-border px-6 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15">
          <Brain className="h-4 w-4 text-accent" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground">
            AI Task Shaper
          </h3>
          <p className="text-xs text-muted-foreground">
            Break complex work into actionable steps
          </p>
        </div>
      </div>

      <div className="p-6">
        {!hasGenerated ? (
          <>
            <div className="mb-4">
              <Textarea
                placeholder="Describe a task or project you need to break down... (e.g., 'Write my thesis proposal')"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                rows={3}
                className="resize-none border-border bg-secondary/30 text-foreground placeholder:text-muted-foreground focus:border-accent"
              />
            </div>

            <div className="mb-4 flex flex-wrap gap-2">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => setInput(prompt)}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <Button
              onClick={handleGenerate}
              disabled={!input.trim() || isGenerating}
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Break It Down
                </>
              )}
            </Button>
          </>
        ) : (
          <>
            <div className="mb-4 rounded-lg bg-accent/5 p-3">
              <p className="text-xs font-medium text-accent">
                Task breakdown for:
              </p>
              <p className="mt-0.5 text-sm text-foreground">{input}</p>
            </div>

            <div className="mb-4 flex flex-col gap-2">
              {breakdown.map((task, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-border bg-secondary/20 p-3 transition-colors hover:border-accent/30"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-accent/15 text-xs font-bold text-accent">
                      {i + 1}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {task.title}
                      </p>
                      <div className="mt-1 flex items-center gap-1.5">
                        <ChevronRight className="h-3 w-3 text-primary" />
                        <span className="text-xs text-primary">
                          {task.nextAction}
                        </span>
                      </div>
                      <span className="mt-1 inline-block text-xs text-muted-foreground">
                        Est. {task.estimatedTime}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setHasGenerated(false)
                  setInput("")
                  setBreakdown([])
                }}
                className="flex-1 border-border text-foreground hover:bg-secondary"
              >
                New Breakdown
              </Button>
              <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                Add to Tasks
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
