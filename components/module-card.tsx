"use client"

import Link from "next/link"
import { useProgress } from "@/context/progress-context"
import { type Module } from "@/lib/data"
import { Cpu, Server, Database, LayoutTemplate, CheckCircle, GitBranch, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const iconMap: Record<string, React.ReactNode> = {
  cpu: <Cpu className="w-4 h-4" />,
  server: <Server className="w-4 h-4" />,
  database: <Database className="w-4 h-4" />,
  layout: <LayoutTemplate className="w-4 h-4" />,
  "check-circle": <CheckCircle className="w-4 h-4" />,
  "git-branch": <GitBranch className="w-4 h-4" />,
}

const colorMap: Record<string, { bg: string; text: string; bar: string }> = {
  blue: { bg: "bg-blue-500/10", text: "text-blue-500", bar: "bg-blue-500" },
  green: { bg: "bg-green-500/10", text: "text-green-500", bar: "bg-green-500" },
  orange: { bg: "bg-orange-500/10", text: "text-orange-500", bar: "bg-orange-500" },
  purple: { bg: "bg-purple-500/10", text: "text-purple-500", bar: "bg-purple-500" },
  teal: { bg: "bg-teal-500/10", text: "text-teal-500", bar: "bg-teal-500" },
  red: { bg: "bg-red-500/10", text: "text-red-500", bar: "bg-red-500" },
}

export function ModuleCard({ module }: { module: Module }) {
  const { moduleProgress } = useProgress()
  const progress = moduleProgress(module.id)
  const colors = colorMap[module.color] ?? colorMap.blue

  return (
    <Link
      href={`/modulos/${module.id}`}
      className="group rounded-xl border border-border bg-card p-5 hover:border-primary/40 transition-all hover:shadow-sm block"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center", colors.bg, colors.text)}>
          {iconMap[module.icon]}
        </div>
        <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
      </div>

      <h3 className="text-sm font-semibold text-foreground mb-1">{module.title}</h3>
      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-4">{module.description}</p>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">{module.lessons.length} lições</span>
          <span className={cn("font-medium", colors.text)}>{progress}%</span>
        </div>
        <div className="h-1 bg-muted rounded-full overflow-hidden">
          <div
            className={cn("h-full rounded-full transition-all duration-500", colors.bar)}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </Link>
  )
}
