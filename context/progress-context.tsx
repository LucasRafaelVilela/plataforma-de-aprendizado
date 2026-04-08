"use client"

import { createContext, useContext, useEffect, useState, useCallback } from "react"
import { doc, getDoc, setDoc } from "firebase/firestore"
import { getFirebaseDb } from "@/lib/firebase"
import { useAuth } from "@/context/auth-context"
import { modules, badges, type Badge } from "@/lib/data"

type ProgressContextType = {
  completedLessons: string[]
  completeLesson: (lessonId: string) => void
  isCompleted: (lessonId: string) => boolean
  globalProgress: number
  moduleProgress: (moduleId: string) => number
  earnedBadges: Badge[]
  totalLessons: number
  syncing: boolean
}

const ProgressContext = createContext<ProgressContextType | null>(null)

const STORAGE_KEY = "se-learning-progress"

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const { user, loading: authLoading } = useAuth()
  const [completedLessons, setCompletedLessons] = useState<string[]>([])
  const [mounted, setMounted] = useState(false)
  const [syncing, setSyncing] = useState(false)

  // Carrega progresso: Firestore se logado, localStorage caso contrário
  useEffect(() => {
    if (authLoading) return

    async function loadProgress() {
      if (user) {
        console.log("[v0] loadProgress: usuário logado uid=", user.uid)
        try {
          const ref = doc(getFirebaseDb(), "progress", user.uid)
          const snap = await getDoc(ref)
          console.log("[v0] loadProgress: snap.exists=", snap.exists(), snap.data())
          if (snap.exists()) {
            setCompletedLessons(snap.data().completedLessons ?? [])
          } else {
            // Migra do localStorage se houver dados locais
            const stored = localStorage.getItem(STORAGE_KEY)
            const local: string[] = stored ? JSON.parse(stored) : []
            setCompletedLessons(local)
            if (local.length > 0) {
              await setDoc(ref, { completedLessons: local })
            }
          }
        } catch (err) {
          console.log("[v0] loadProgress ERROR:", err)
          setCompletedLessons([])
        }
      } else {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored) {
          try {
            setCompletedLessons(JSON.parse(stored))
          } catch {
            setCompletedLessons([])
          }
        }
      }
      setMounted(true)
    }

    loadProgress()
  }, [user, authLoading])

  // Persiste alterações no Firestore ou localStorage
  const persist = useCallback(
    async (lessons: string[]) => {
      if (!mounted) return
      if (user) {
        setSyncing(true)
        try {
          console.log("[v0] persist: salvando no Firestore uid=", user.uid, "lessons=", lessons)
          await setDoc(doc(getFirebaseDb(), "progress", user.uid), { completedLessons: lessons })
          console.log("[v0] persist: salvo com sucesso")
        } catch (err) {
          console.log("[v0] persist ERROR:", err)
        } finally {
          setSyncing(false)
        }
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lessons))
      }
    },
    [user, mounted]
  )

  const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0)

  // Apenas marca como concluída — não permite desmarcar
  const completeLesson = useCallback(
    (lessonId: string) => {
      setCompletedLessons((prev) => {
        if (prev.includes(lessonId)) return prev // já concluída, ignora
        const next = [...prev, lessonId]
        persist(next)
        return next
      })
    },
    [persist]
  )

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
        completeLesson,
        isCompleted,
        globalProgress,
        moduleProgress,
        earnedBadges,
        totalLessons,
        syncing,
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
