"use client"

import { useProgress } from "@/context/progress-context"
import { badges } from "@/lib/data"
import {
  Star,
  Flame,
  Cpu,
  Server,
  Database,
  LayoutTemplate,
  Shield,
  GitBranch,
  TrendingUp,
  Award,
} from "lucide-react"
import { cn } from "@/lib/utils"

const iconMap: Record<string, React.ReactNode> = {
  star: <Star className="w-6 h-6" />,
  flame: <Flame className="w-6 h-6" />,
  cpu: <Cpu className="w-6 h-6" />,
  server: <Server className="w-6 h-6" />,
  database: <Database className="w-6 h-6" />,
  layout: <LayoutTemplate className="w-6 h-6" />,
  shield: <Shield className="w-6 h-6" />,
  "git-branch": <GitBranch className="w-6 h-6" />,
  "trending-up": <TrendingUp className="w-6 h-6" />,
  award: <Award className="w-6 h-6" />,
}

export function AchievementsPage() {
  const { earnedBadges, completedLessons } = useProgress()
  const earnedIds = new Set(earnedBadges.map((b) => b.id))

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-foreground text-balance">Conquistas</h1>
        <p className="text-muted-foreground mt-1">
          {earnedBadges.length} de {badges.length} conquistas desbloqueadas
        </p>
      </div>

      {/* Earned */}
      {earnedBadges.length > 0 && (
        <div>
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Desbloqueadas
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {badges.filter((b) => earnedIds.has(b.id)).map((badge) => (
              <BadgeCard key={badge.id} badge={badge} earned />
            ))}
          </div>
        </div>
      )}

      {/* Locked */}
      <div>
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
          Bloqueadas
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {badges.filter((b) => !earnedIds.has(b.id)).map((badge) => (
            <BadgeCard key={badge.id} badge={badge} earned={false} />
          ))}
        </div>
      </div>
    </div>
  )
}

function BadgeCard({ badge, earned }: { badge: (typeof badges)[number]; earned: boolean }) {
  return (
    <div
      className={cn(
        "rounded-xl border p-5 flex flex-col items-center text-center gap-3 transition-all",
        earned
          ? "border-primary/30 bg-primary/5"
          : "border-border bg-card opacity-50"
      )}
    >
      <div
        className={cn(
          "w-14 h-14 rounded-full flex items-center justify-center",
          earned ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
        )}
      >
        {iconMap[badge.icon] ?? <Star className="w-6 h-6" />}
      </div>
      <div>
        <p className={cn("text-sm font-semibold", earned ? "text-foreground" : "text-muted-foreground")}>
          {badge.title}
        </p>
        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{badge.description}</p>
      </div>
      {earned && (
        <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
          Conquistado
        </span>
      )}
    </div>
  )
}
