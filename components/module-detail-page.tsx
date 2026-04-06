"use client"

import Link from "next/link"
import { useProgress } from "@/context/progress-context"
import { type Module } from "@/lib/data"
import { CheckCircle2, Circle, PlayCircle, FileText, ArrowLeft } from "lucide-react"
import { cn } from "@/lib/utils"

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  blue: { bg: "bg-blue-500/10", text: "text-blue-500", border: "border-blue-500/30" },
  green: { bg: "bg-green-500/10", text: "text-green-500", border: "border-green-500/30" },
  orange: { bg: "bg-orange-500/10", text: "text-orange-500", border: "border-orange-500/30" },
  purple: { bg: "bg-purple-500/10", text: "text-purple-500", border: "border-purple-500/30" },
  teal: { bg: "bg-teal-500/10", text: "text-teal-500", border: "border-teal-500/30" },
  red: { bg: "bg-red-500/10", text: "text-red-500", border: "border-red-500/30" },
}

export function ModuleDetailPage({ module }: { module: Module }) {
  const { moduleProgress, isCompleted } = useProgress()
  const progress = moduleProgress(module.id)
  const colors = colorMap[module.color] ?? colorMap.blue
  const completedCount = module.lessons.filter((l) => isCompleted(l.id)).length

  return (
    <div className="space-y-8">
      {/* Back */}
      <Link
        href="/modulos"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Todos os módulos
      </Link>

      {/* Header */}
      <div className={cn("rounded-xl border p-6", colors.border, colors.bg)}>
        <h1 className={cn("text-2xl font-bold text-balance", colors.text)}>{module.title}</h1>
        <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{module.description}</p>
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">
              {completedCount} de {module.lessons.length} lições concluídas
            </span>
            <span className={cn("font-semibold", colors.text)}>{progress}%</span>
          </div>
          <div className="h-2 bg-background/50 rounded-full overflow-hidden">
            <div
              className={cn("h-full rounded-full transition-all duration-500", `bg-${module.color}-500`)}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Lessons list */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Lições</h2>
        {module.lessons.map((lesson, index) => {
          const done = isCompleted(lesson.id)
          return (
            <Link
              key={lesson.id}
              href={`/modulos/${module.id}/${lesson.id}`}
              className={cn(
                "group flex items-center gap-4 rounded-xl border p-4 transition-all",
                done
                  ? "border-border bg-card opacity-70 hover:opacity-100"
                  : "border-border bg-card hover:border-primary/40 hover:shadow-sm"
              )}
            >
              <div className="flex-shrink-0">
                {done ? (
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                ) : (
                  <Circle className="w-5 h-5 text-muted-foreground" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-xs text-muted-foreground">#{index + 1}</span>
                  {lesson.contentType === "video" ? (
                    <PlayCircle className="w-3 h-3 text-muted-foreground" />
                  ) : (
                    <FileText className="w-3 h-3 text-muted-foreground" />
                  )}
                  <span className="text-xs text-muted-foreground capitalize">{lesson.contentType === "video" ? "vídeo" : "artigo"}</span>
                  <span className="text-xs text-muted-foreground">&bull; {lesson.duration}</span>
                </div>
                <p className={cn("text-sm font-medium truncate", done ? "line-through text-muted-foreground" : "text-foreground")}>
                  {lesson.title}
                </p>
              </div>
              {done && (
                <span className="text-xs text-green-500 font-medium flex-shrink-0">Concluído</span>
              )}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
