import subprocess
import sys
import os

os.chdir("/vercel/share/v0-project")

result = subprocess.run(
    ["pnpm", "add", "firebase@^11.6.0"],
    capture_output=True,
    text=True
)

print("STDOUT:", result.stdout)
print("STDERR:", result.stderr)
print("Return code:", result.returncode)

if result.returncode != 0:
    sys.exit(1)
else:
    print("firebase instalado com sucesso!")
