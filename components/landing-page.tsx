"use client"

import { useState } from "react"
import { LandingNav } from "@/components/landing-nav"
import { LandingHero } from "@/components/landing-hero"
import { LandingFeatures } from "@/components/landing-features"
import { LandingSteps } from "@/components/landing-steps"
import { AuthModal } from "@/components/auth-modal"
import { Zap } from "lucide-react"

export function LandingPage() {
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signup")

  const openSignUp = () => {
    setAuthMode("signup")
    setAuthOpen(true)
  }

  const openSignIn = () => {
    setAuthMode("signin")
    setAuthOpen(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <LandingNav onSignIn={openSignIn} onSignUp={openSignUp} />
      <LandingHero onGetStarted={openSignUp} />
      <LandingFeatures />
      <LandingSteps onGetStarted={openSignUp} />

      {/* Footer */}
      <footer className="border-t border-border px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 md:flex-row md:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
              <Zap className="h-3.5 w-3.5 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold text-foreground">
              FlowState
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Built for students and early-career professionals who refuse to burn out.
          </p>
        </div>
      </footer>

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        initialMode={authMode}
      />
    </div>
  )
}
