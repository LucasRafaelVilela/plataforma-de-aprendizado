import { execSync } from "child_process"
import { resolve } from "path"

const projectDir = resolve("/vercel/share/v0-project")

console.log("Gerando package-lock.json com npm...")
execSync("npm install", { cwd: projectDir, stdio: "inherit" })
console.log("Concluido!")
