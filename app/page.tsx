"use client"

import { useAuth } from "@/lib/auth-context"
import { LandingPage } from "@/components/landing-page"
import { Onboarding } from "@/components/onboarding"
import { Dashboard } from "@/components/dashboard"

export default function Page() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <span className="text-sm text-muted-foreground">Loading...</span>
        </div>
      </div>
    )
  }

  // Not signed in: show landing page
  if (!user) {
    return <LandingPage />
  }

  // Signed in but hasn't seen onboarding: show instructions
  if (!user.hasSeenOnboarding) {
    return <Onboarding />
  }

  // Signed in and onboarded: show dashboard
  return <Dashboard />
}
