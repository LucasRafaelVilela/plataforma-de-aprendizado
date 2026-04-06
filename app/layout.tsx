import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ProgressProvider } from "@/context/progress-context"
import { Sidebar } from "@/components/sidebar"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: "DevPath — Plataforma de Aprendizado",
  description:
    "Evolua do iniciante ao engenheiro sênior com módulos estruturados de Engenharia de Software.",
  generator: "v0.app",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} font-sans antialiased bg-background text-foreground`}>
        <ProgressProvider>
          <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1 ml-60 p-8 max-w-5xl">
              {children}
            </main>
          </div>
        </ProgressProvider>
      </body>
    </html>
  )
}
