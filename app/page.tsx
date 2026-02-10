"use client"

import { useState, useCallback } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { CapacityGauge } from "@/components/capacity-gauge"
import { MorningCheckin } from "@/components/morning-checkin"
import { TaskList } from "@/components/task-list"
import { FocusTimer } from "@/components/focus-timer"
import { AITaskShaper } from "@/components/ai-task-shaper"
import { QuickStats } from "@/components/quick-stats"

interface ActiveTask {
  id: string
  title: string
  nextAction: string
}

export default function Page() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [showCheckin, setShowCheckin] = useState(true)
  const [energy, setEnergy] = useState(7)
  const [focusTask, setFocusTask] = useState<ActiveTask | null>(null)
  const [sessionsLogged, setSessionsLogged] = useState(0)

  const maxCapacity = Math.round(energy * 0.8 + 2)
  const usedCapacity = Math.round(sessionsLogged * 0.4 * 10) / 10
  const remainingCapacity = Math.max(0, maxCapacity - usedCapacity)

  const handleCheckinComplete = (data: {
    energy: number
    sleep: string
    mood: string
  }) => {
    setEnergy(data.energy)
    setShowCheckin(false)
  }

  const handleStartFocus = (task: ActiveTask) => {
    setFocusTask(task)
    setActiveTab("dashboard")
  }

  const handleSessionComplete = useCallback((minutes: number) => {
    setSessionsLogged((s) => s + 1)
  }, [])

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <MorningCheckin isOpen={showCheckin} onComplete={handleCheckinComplete} />

      <AppSidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="flex flex-1 flex-col overflow-hidden">
        <DashboardHeader />

        <main className="flex-1 overflow-y-auto p-6">
          {activeTab === "dashboard" && (
            <div className="mx-auto max-w-7xl">
              <QuickStats />

              <div className="mt-6 grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2 flex flex-col gap-6">
                  <CapacityGauge
                    capacity={energy}
                    maxCapacity={maxCapacity}
                    usedCapacity={usedCapacity}
                  />
                  <TaskList
                    remainingCapacity={remainingCapacity}
                    onStartFocus={handleStartFocus}
                  />
                </div>

                <div className="flex flex-col gap-6">
                  <FocusTimer
                    activeTask={focusTask}
                    onSessionComplete={handleSessionComplete}
                  />
                  <AITaskShaper />
                </div>
              </div>
            </div>
          )}

          {activeTab === "tasks" && (
            <div className="mx-auto max-w-4xl">
              <TaskList
                remainingCapacity={remainingCapacity}
                onStartFocus={handleStartFocus}
              />
            </div>
          )}

          {activeTab === "focus" && (
            <div className="mx-auto max-w-md">
              <FocusTimer
                activeTask={focusTask}
                onSessionComplete={handleSessionComplete}
              />
            </div>
          )}

          {activeTab === "ai-shaper" && (
            <div className="mx-auto max-w-2xl">
              <AITaskShaper />
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="mx-auto max-w-4xl">
              <AnalyticsPlaceholder />
            </div>
          )}

          {activeTab === "settings" && (
            <div className="mx-auto max-w-2xl">
              <SettingsPlaceholder />
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

function AnalyticsPlaceholder() {
  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Weekly Overview
        </h3>
        <div className="grid grid-cols-7 gap-2">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
            (day, i) => (
              <div key={day} className="flex flex-col items-center gap-2">
                <div className="flex flex-col gap-1">
                  {[3, 2, 4, 1].map((block, j) => (
                    <div
                      key={j}
                      className="h-8 w-full rounded-sm"
                      style={{
                        backgroundColor:
                          i < 5
                            ? `hsl(var(--primary) / ${0.15 + block * 0.2})`
                            : "hsl(var(--secondary))",
                      }}
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">{day}</span>
              </div>
            )
          )}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Energy Trends
          </h3>
          <div className="flex items-end gap-2">
            {[6, 7, 5, 8, 7, 6, 7].map((val, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <div
                  className="w-full rounded-t-sm bg-accent"
                  style={{ height: `${val * 12}px` }}
                />
                <span className="text-xs text-muted-foreground">{val}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Focus Hours
          </h3>
          <div className="flex items-end gap-2">
            {[4, 5, 3, 6, 5, 2, 3].map((val, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <div
                  className="w-full rounded-t-sm bg-primary"
                  style={{ height: `${val * 14}px` }}
                />
                <span className="text-xs text-muted-foreground">{val}h</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function SettingsPlaceholder() {
  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Preferences
        </h3>
        <div className="flex flex-col gap-4">
          {[
            {
              label: "Default Focus Duration",
              value: "25 minutes",
            },
            {
              label: "Daily Capacity Buffer",
              value: "1 hour",
            },
            {
              label: "Recovery Mode Threshold",
              value: "Energy below 4",
            },
            {
              label: "Morning Check-in",
              value: "Enabled",
            },
          ].map((setting) => (
            <div
              key={setting.label}
              className="flex items-center justify-between rounded-lg bg-secondary/30 px-4 py-3"
            >
              <span className="text-sm text-foreground">{setting.label}</span>
              <span className="text-sm text-muted-foreground">
                {setting.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
