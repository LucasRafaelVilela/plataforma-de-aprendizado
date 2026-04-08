import subprocess, os

project_dir = "/vercel/share/v0-project"

print("Gerando package-lock.json com npm...")
result = subprocess.run(
    ["npm", "install"],
    cwd=project_dir,
    capture_output=True,
    text=True
)
print(result.stdout)
if result.returncode != 0:
    print("ERRO:", result.stderr)
else:
    print("Concluido! package-lock.json gerado.")
