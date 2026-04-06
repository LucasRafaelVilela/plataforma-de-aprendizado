"use client"

import Link from "next/link"
import { useProgress } from "@/context/progress-context"
import { modules } from "@/lib/data"
import { ArrowRight, PlayCircle, FileText } from "lucide-react"

export function NextLessonCard() {
  const { isCompleted } = useProgress()

  // Find the first uncompleted lesson across all modules
  let nextLesson: { moduleTitle: string; lessonId: string; title: string; moduleId: string; contentType: string } | null =
    null

  for (const mod of modules) {
    for (const lesson of mod.lessons) {
      if (!isCompleted(lesson.id)) {
        nextLesson = {
          moduleTitle: mod.title,
          lessonId: lesson.id,
          title: lesson.title,
          moduleId: mod.id,
          contentType: lesson.contentType,
        }
        break
      }
    }
    if (nextLesson) break
  }

  if (!nextLesson) {
    return (
      <div className="rounded-xl border border-border bg-card p-6 flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center flex-shrink-0">
          <span className="text-green-500 text-lg">✓</span>
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">Todas as lições concluídas!</p>
          <p className="text-xs text-muted-foreground mt-0.5">Você completou toda a plataforma. Incrível!</p>
        </div>
      </div>
    )
  }

  return (
    <Link
      href={`/modulos/${nextLesson.moduleId}/${nextLesson.lessonId}`}
      className="group rounded-xl border border-border bg-card p-5 flex items-center justify-between hover:border-primary/50 transition-colors"
    >
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
          {nextLesson.contentType === "video" ? (
            <PlayCircle className="w-5 h-5 text-primary" />
          ) : (
            <FileText className="w-5 h-5 text-primary" />
          )}
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-0.5">
            Próxima aula &bull; {nextLesson.moduleTitle}
          </p>
          <p className="text-sm font-medium text-foreground">{nextLesson.title}</p>
        </div>
      </div>
      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
    </Link>
  )
}
