"use client"

import { useState } from "react"
import {
  Plus,
  ChevronRight,
  Clock,
  GripVertical,
  Check,
  AlertTriangle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface Task {
  id: string
  title: string
  nextAction: string
  estimatedTime: number
  priority: "high" | "medium" | "low"
  completed: boolean
}

const initialTasks: Task[] = [
  {
    id: "1",
    title: "Write thesis introduction",
    nextAction: "Outline the first 3 paragraphs",
    estimatedTime: 2,
    priority: "high",
    completed: false,
  },
  {
    id: "2",
    title: "Review lecture notes",
    nextAction: "Summarize Chapter 5 key concepts",
    estimatedTime: 1,
    priority: "medium",
    completed: false,
  },
  {
    id: "3",
    title: "Prepare presentation slides",
    nextAction: "Create title slide and agenda",
    estimatedTime: 1.5,
    priority: "high",
    completed: false,
  },
  {
    id: "4",
    title: "Email professor about extension",
    nextAction: "Draft email with justification",
    estimatedTime: 0.5,
    priority: "low",
    completed: true,
  },
]

const priorityStyles = {
  high: "border-l-destructive",
  medium: "border-l-primary",
  low: "border-l-accent",
}

const priorityDots = {
  high: "bg-destructive",
  medium: "bg-primary",
  low: "bg-accent",
}

interface TaskListProps {
  remainingCapacity: number
  onStartFocus: (task: Task) => void
}

export function TaskList({ remainingCapacity, onStartFocus }: TaskListProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newTitle, setNewTitle] = useState("")
  const [newAction, setNewAction] = useState("")
  const [newTime, setNewTime] = useState("")
  const [newPriority, setNewPriority] = useState<"high" | "medium" | "low">(
    "medium"
  )

  const totalPlanned = tasks
    .filter((t) => !t.completed)
    .reduce((acc, t) => acc + t.estimatedTime, 0)
  const isOverCapacity = totalPlanned > remainingCapacity

  const toggleComplete = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  const addTask = () => {
    if (!newTitle.trim() || !newAction.trim()) return
    const newTask: Task = {
      id: Date.now().toString(),
      title: newTitle,
      nextAction: newAction,
      estimatedTime: Number(newTime) || 1,
      priority: newPriority,
      completed: false,
    }
    setTasks((prev) => [...prev, newTask])
    setNewTitle("")
    setNewAction("")
    setNewTime("")
    setShowAddForm(false)
  }

  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-6 py-4">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Today&apos;s Tasks
          </h3>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {tasks.filter((t) => t.completed).length} of {tasks.length}{" "}
            completed
          </p>
        </div>
        <div className="flex items-center gap-3">
          {isOverCapacity && (
            <div className="flex items-center gap-1.5 rounded-full bg-destructive/15 px-2.5 py-1 text-xs font-medium text-destructive">
              <AlertTriangle className="h-3 w-3" />
              Over capacity
            </div>
          )}
          <Button
            size="sm"
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="mr-1 h-3.5 w-3.5" />
            Add Task
          </Button>
        </div>
      </div>

      {showAddForm && (
        <div className="border-b border-border bg-secondary/20 p-4">
          <div className="flex flex-col gap-3">
            <Input
              placeholder="Task title..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="border-border bg-card text-foreground placeholder:text-muted-foreground"
            />
            <Input
              placeholder="What's the very next action? (required)"
              value={newAction}
              onChange={(e) => setNewAction(e.target.value)}
              className="border-border bg-card text-foreground placeholder:text-muted-foreground"
            />
            <div className="flex items-center gap-3">
              <Input
                type="number"
                placeholder="Est. hours"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                className="w-28 border-border bg-card text-foreground placeholder:text-muted-foreground"
              />
              <div className="flex gap-1.5">
                {(["high", "medium", "low"] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setNewPriority(p)}
                    className={cn(
                      "rounded-lg border px-3 py-1.5 text-xs font-medium capitalize transition-colors",
                      newPriority === p
                        ? "border-primary bg-primary/15 text-primary"
                        : "border-border text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <Button
                size="sm"
                onClick={addTask}
                className="ml-auto bg-primary text-primary-foreground"
              >
                Add
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="divide-y divide-border">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={cn(
              "flex items-center gap-3 border-l-2 px-4 py-3 transition-colors",
              priorityStyles[task.priority],
              task.completed && "opacity-50"
            )}
          >
            <GripVertical className="h-4 w-4 shrink-0 cursor-grab text-muted-foreground/40" />
            <button
              type="button"
              onClick={() => toggleComplete(task.id)}
              className={cn(
                "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors",
                task.completed
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-muted-foreground/30 hover:border-primary"
              )}
            >
              {task.completed && <Check className="h-3 w-3" />}
            </button>

            <div className="flex-1">
              <p
                className={cn(
                  "text-sm font-medium text-foreground",
                  task.completed && "line-through"
                )}
              >
                {task.title}
              </p>
              <div className="mt-0.5 flex items-center gap-2">
                <ChevronRight className="h-3 w-3 text-accent" />
                <span className="text-xs text-accent">{task.nextAction}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                {task.estimatedTime}h
              </div>
              <div
                className={cn(
                  "h-2 w-2 rounded-full",
                  priorityDots[task.priority]
                )}
              />
              {!task.completed && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onStartFocus(task)}
                  className="h-7 border-border px-2 text-xs text-foreground hover:bg-primary/10 hover:text-primary"
                >
                  Focus
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-border bg-secondary/20 px-6 py-3">
        <span className="text-xs text-muted-foreground">
          Total planned: {totalPlanned}h
        </span>
        <span
          className={cn(
            "text-xs font-medium",
            isOverCapacity ? "text-destructive" : "text-primary"
          )}
        >
          {isOverCapacity
            ? `${(totalPlanned - remainingCapacity).toFixed(1)}h over capacity`
            : `${(remainingCapacity - totalPlanned).toFixed(1)}h available`}
        </span>
      </div>
    </div>
  )
}
