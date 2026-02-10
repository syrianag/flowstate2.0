import React from "react"
import { Inter, JetBrains_Mono } from "next/font/google"
import { AuthProvider } from "@/lib/auth-context"

import "./globals.css"

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const _jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
})

export const metadata = {
  title: "FlowState - Burnout-Aware Daily Planner",
  description:
    "An energy-aware daily planner that builds realistic schedules and prevents burnout through capacity gating and smart focus sessions.",
}

export const viewport = {
  themeColor: "#0a0a0a",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
