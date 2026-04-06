"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { modules, badges, type Badge } from "@/lib/data"

type ProgressContextType = {
  completedLessons: string[]
  toggleLesson: (lessonId: string) => void
  isCompleted: (lessonId: string) => boolean
  globalProgress: number
  moduleProgress: (moduleId: string) => number
  earnedBadges: Badge[]
  totalLessons: number
}

const ProgressContext = createContext<ProgressContextType | null>(null)

const STORAGE_KEY = "se-learning-progress"

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [completedLessons, setCompletedLessons] = useState<string[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setCompletedLessons(JSON.parse(stored))
      } catch {
        setCompletedLessons([])
      }
    }
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedLessons))
    }
  }, [completedLessons, mounted])

  const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0)

  const toggleLesson = (lessonId: string) => {
    setCompletedLessons((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
    )
  }

  const isCompleted = (lessonId: string) => completedLessons.includes(lessonId)

  const globalProgress =
    totalLessons > 0 ? Math.round((completedLessons.length / totalLessons) * 100) : 0

  const moduleProgress = (moduleId: string) => {
    const mod = modules.find((m) => m.id === moduleId)
    if (!mod || mod.lessons.length === 0) return 0
    const done = mod.lessons.filter((l) => completedLessons.includes(l.id)).length
    return Math.round((done / mod.lessons.length) * 100)
  }

  const earnedBadges = badges.filter((b) => b.condition(completedLessons))

  return (
    <ProgressContext.Provider
      value={{
        completedLessons,
        toggleLesson,
        isCompleted,
        globalProgress,
        moduleProgress,
        earnedBadges,
        totalLessons,
      }}
    >
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error("useProgress must be used inside ProgressProvider")
  return ctx
}
