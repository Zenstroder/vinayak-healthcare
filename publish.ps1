param(
  [string]$Message = "Update Vinayak Healthcare website"
)

$ErrorActionPreference = "Stop"

if (-not (Get-Command npm.cmd -ErrorAction SilentlyContinue)) {
  $env:Path = "C:\Program Files\nodejs;" + $env:Path
}
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  $env:Path = "C:\Program Files\Git\cmd;" + $env:Path
}

Write-Host "1. Verifying production build..." -ForegroundColor Cyan
npm.cmd run build
if ($LASTEXITCODE -ne 0) {
  throw "Build failed. Aborting push so Vercel stays safe."
}

Write-Host "2. Checking for changes..." -ForegroundColor Cyan
git add -A
$changes = git status --porcelain
if (-not $changes) {
  Write-Host "No new changes to push." -ForegroundColor Yellow
  exit 0
}

Write-Host "3. Committing and pushing to GitHub (Vercel will auto-deploy)..." -ForegroundColor Cyan
git commit -m $Message
git push origin main
if ($LASTEXITCODE -ne 0) {
  throw "git push failed."
}

Write-Host "Done! Vercel is now automatically updating https://vinayak-healthcare.vercel.app/" -ForegroundColor Green
