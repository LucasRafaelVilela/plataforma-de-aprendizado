"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, BookOpen, Trophy, Code2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { useProgress } from "@/context/progress-context"

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/modulos", label: "Módulos", icon: BookOpen },
  { href: "/conquistas", label: "Conquistas", icon: Trophy },
]

export function Sidebar() {
  const pathname = usePathname()
  const { globalProgress } = useProgress()

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 border-r border-border bg-card flex flex-col z-40">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Code2 className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground leading-none">DevPath</p>
            <p className="text-xs text-muted-foreground mt-0.5">Learning Platform</p>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Progress footer */}
      <div className="p-4 border-t border-border">
        <p className="text-xs text-muted-foreground mb-2">Progresso geral</p>
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${globalProgress}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-1.5">{globalProgress}% concluído</p>
      </div>
    </aside>
  )
}
