"use client"

import Link from "next/link"
import { useProgress } from "@/context/progress-context"
import { type Module, type Lesson } from "@/lib/data"
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  PlayCircle,
  FileText,
  Clock,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export function LessonPage({ module, lesson, prevLesson, nextLesson }: {
  module: Module
  lesson: Lesson
  prevLesson: Lesson | null
  nextLesson: Lesson | null
}) {
  const { isCompleted, completeLesson, syncing } = useProgress()
  const done = isCompleted(lesson.id)

  const colorMap: Record<string, { bg: string; text: string }> = {
    blue: { bg: "bg-blue-500/10", text: "text-blue-500" },
    green: { bg: "bg-green-500/10", text: "text-green-500" },
    orange: { bg: "bg-orange-500/10", text: "text-orange-500" },
    purple: { bg: "bg-purple-500/10", text: "text-purple-500" },
    teal: { bg: "bg-teal-500/10", text: "text-teal-500" },
    red: { bg: "bg-red-500/10", text: "text-red-500" },
  }
  const colors = colorMap[module.color] ?? colorMap.blue

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Back */}
      <Link
        href={`/modulos/${module.id}`}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        {module.title}
      </Link>

      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full", colors.bg, colors.text)}>
            {module.title}
          </span>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            {lesson.contentType === "video" ? (
              <><PlayCircle className="w-3 h-3" /> Vídeo</>
            ) : (
              <><FileText className="w-3 h-3" /> Artigo</>
            )}
          </span>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Clock className="w-3 h-3" /> {lesson.duration}
          </span>
        </div>
        <h1 className="text-2xl font-bold text-foreground text-balance">{lesson.title}</h1>
      </div>

      {/* Description */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Sobre esta lição</h2>
        <p className="text-sm text-foreground leading-relaxed">{lesson.description}</p>
      </div>

      {/* CTA */}
      <div className="rounded-xl border border-border bg-card p-6 space-y-4">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Conteúdo externo</h2>
        <a
          href={lesson.contentUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-lg border border-border bg-background hover:border-primary/50 p-4 transition-colors group"
        >
          <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0", colors.bg, colors.text)}>
            {lesson.contentType === "video" ? <PlayCircle className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">{lesson.title}</p>
            <p className="text-xs text-muted-foreground truncate">{lesson.contentUrl}</p>
          </div>
          <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors flex-shrink-0" />
        </a>

        <Button
          onClick={() => !done && completeLesson(lesson.id)}
          disabled={done || syncing}
          variant={done ? "outline" : "default"}
          className={cn(
            "w-full gap-2",
            done && "text-green-500 border-green-500/50 bg-green-500/10 cursor-default opacity-100"
          )}
        >
          {syncing ? (
            <>
              <CheckCircle2 className="w-4 h-4 animate-pulse" />
              Salvando...
            </>
          ) : done ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              Concluida
            </>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4" />
              Marcar como concluida
            </>
          )}
        </Button>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-4 pt-2">
        {prevLesson ? (
          <Link
            href={`/modulos/${module.id}/${prevLesson.id}`}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="truncate max-w-[180px]">{prevLesson.title}</span>
          </Link>
        ) : (
          <div />
        )}
        {nextLesson ? (
          <Link
            href={`/modulos/${module.id}/${nextLesson.id}`}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <span className="truncate max-w-[180px]">{nextLesson.title}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        ) : (
          <Link
            href={`/modulos/${module.id}`}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Ver módulo
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  )
}
