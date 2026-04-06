import { execSync } from "child_process"

console.log("[v0] Instalando firebase...")
try {
  const result = execSync("pnpm add firebase@^11.6.0", {
    cwd: "/vercel/share/v0-project",
    encoding: "utf8",
    stdio: "pipe",
  })
  console.log("[v0] Output:", result)
  console.log("[v0] firebase instalado com sucesso!")
} catch (err) {
  console.error("[v0] Erro:", err.message)
  console.error("[v0] stdout:", err.stdout)
  console.error("[v0] stderr:", err.stderr)
}
