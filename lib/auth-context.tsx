"use client"

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react"

interface User {
  name: string
  email: string
  hasSeenOnboarding: boolean
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  signUp: (name: string, email: string, password: string) => string | null
  signIn: (email: string, password: string) => string | null
  signOut: () => void
  completeOnboarding: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const session = localStorage.getItem("flowstate_session")
    if (session) {
      try {
        setUser(JSON.parse(session))
      } catch {
        localStorage.removeItem("flowstate_session")
      }
    }
    setIsLoading(false)
  }, [])

  const signUp = (name: string, email: string, password: string): string | null => {
    const users = JSON.parse(localStorage.getItem("flowstate_users") || "[]")
    if (users.find((u: { email: string }) => u.email === email)) {
      return "An account with this email already exists."
    }
    const newUser = { name, email, password, hasSeenOnboarding: false }
    users.push(newUser)
    localStorage.setItem("flowstate_users", JSON.stringify(users))

    const sessionUser = { name, email, hasSeenOnboarding: false }
    localStorage.setItem("flowstate_session", JSON.stringify(sessionUser))
    setUser(sessionUser)
    return null
  }

  const signIn = (email: string, password: string): string | null => {
    const users = JSON.parse(localStorage.getItem("flowstate_users") || "[]")
    const found = users.find(
      (u: { email: string; password: string }) =>
        u.email === email && u.password === password
    )
    if (!found) {
      return "Invalid email or password."
    }
    const sessionUser = {
      name: found.name,
      email: found.email,
      hasSeenOnboarding: found.hasSeenOnboarding,
    }
    localStorage.setItem("flowstate_session", JSON.stringify(sessionUser))
    setUser(sessionUser)
    return null
  }

  const signOut = () => {
    localStorage.removeItem("flowstate_session")
    setUser(null)
  }

  const completeOnboarding = () => {
    if (!user) return
    const updatedUser = { ...user, hasSeenOnboarding: true }
    setUser(updatedUser)
    localStorage.setItem("flowstate_session", JSON.stringify(updatedUser))

    const users = JSON.parse(localStorage.getItem("flowstate_users") || "[]")
    const idx = users.findIndex((u: { email: string }) => u.email === user.email)
    if (idx !== -1) {
      users[idx].hasSeenOnboarding = true
      localStorage.setItem("flowstate_users", JSON.stringify(users))
    }
  }

  return (
    <AuthContext.Provider
      value={{ user, isLoading, signUp, signIn, signOut, completeOnboarding }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
