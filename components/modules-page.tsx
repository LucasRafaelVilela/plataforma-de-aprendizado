"use client"

import Link from "next/link"
import { useProgress } from "@/context/progress-context"
import { modules } from "@/lib/data"
import { ModuleCard } from "@/components/module-card"

export function ModulesPage() {
  const { globalProgress, completedLessons } = useProgress()

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-foreground text-balance">Módulos</h1>
        <p className="text-muted-foreground mt-1">
          {completedLessons.length} lições concluídas &bull; {globalProgress}% do total
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {modules.map((mod) => (
          <ModuleCard key={mod.id} module={mod} />
        ))}
      </div>
    </div>
  )
}
