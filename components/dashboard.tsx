"use client"

import { useProgress } from "@/context/progress-context"
import { useAuth } from "@/context/auth-context"
import { getLevelInfo, modules } from "@/lib/data"
import { BookCheck, Layers, TrendingUp, Award } from "lucide-react"
import Link from "next/link"
import { ModuleCard } from "@/components/module-card"
import { NextLessonCard } from "@/components/next-lesson-card"

export function Dashboard() {
  const { globalProgress, completedLessons, earnedBadges, totalLessons } = useProgress()
  const { user } = useAuth()
  const level = getLevelInfo(globalProgress)
  const firstName = user?.displayName?.split(" ")[0] ?? user?.email?.split("@")[0] ?? "dev"

  const levelColors: Record<string, string> = {
    blue: "text-blue-500",
    green: "text-green-500",
    orange: "text-orange-500",
    purple: "text-[hsl(var(--level-senior))]",
  }

  const levelBg: Record<string, string> = {
    blue: "bg-blue-500/10",
    green: "bg-green-500/10",
    orange: "bg-orange-500/10",
    purple: "bg-[hsl(var(--level-senior))]/10",
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground text-balance">Olá, {firstName}.</h1>
        <p className="text-muted-foreground mt-1">Continue de onde parou e evolua suas habilidades.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={<TrendingUp className="w-4 h-4" />}
          label="Progresso geral"
          value={`${globalProgress}%`}
          sub={`${completedLessons.length} de ${totalLessons} lições`}
        />
        <StatCard
          icon={<BookCheck className="w-4 h-4" />}
          label="Lições concluídas"
          value={String(completedLessons.length)}
          sub={`${totalLessons - completedLessons.length} restantes`}
        />
        <StatCard
          icon={<Layers className="w-4 h-4" />}
          label="Módulos ativos"
          value={String(modules.length)}
          sub="trilhas de aprendizado"
        />
        <StatCard
          icon={<Award className="w-4 h-4" />}
          label="Conquistas"
          value={String(earnedBadges.length)}
          sub={`de 10 possíveis`}
        />
      </div>

      {/* Level */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Nível atual</p>
            <p className={`text-2xl font-bold mt-1 ${levelColors[level.color]}`}>{level.label}</p>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-medium ${levelBg[level.color]} ${levelColors[level.color]}`}>
            {globalProgress}%
          </div>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-700"
            style={{ width: `${globalProgress}%` }}
          />
        </div>
        {level.next && (
          <p className="text-xs text-muted-foreground mt-3">
            Falta <span className="text-foreground font-medium">{level.nextThreshold! - globalProgress}%</span> para chegar ao nível{" "}
            <span className="text-foreground font-medium">{level.next}</span>
          </p>
        )}
        {!level.next && (
          <p className="text-xs text-muted-foreground mt-3">
            Parabéns! Você atingiu o nível máximo.
          </p>
        )}
      </div>

      {/* Next lesson */}
      <NextLessonCard />

      {/* Modules overview */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-foreground">Módulos</h2>
          <Link href="/modulos" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
            Ver todos
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {modules.map((mod) => (
            <ModuleCard key={mod.id} module={mod} />
          ))}
        </div>
      </div>
    </div>
  )
}

function StatCard({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode
  label: string
  value: string
  sub: string
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center gap-2 text-muted-foreground mb-3">
        {icon}
        <span className="text-xs font-medium">{label}</span>
      </div>
      <p className="text-2xl font-bold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground mt-1">{sub}</p>
    </div>
  )
}
