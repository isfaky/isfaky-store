# ISFAKY STORE — one-click GitHub push (run on YOUR Windows PC)
# Double-click PUSH-TO-GITHUB.bat instead of running this directly.
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
Write-Host "ISFAKY STORE: checking Git..." -ForegroundColor Green
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Host "Git not found. Installing via winget... (may ask for admin)" -ForegroundColor Yellow
  winget install --id Git.Git -e --accept-source-agreements --accept-package-agreements
  $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
}
if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
  Write-Host "Installing GitHub CLI via winget..." -ForegroundColor Yellow
  winget install --id GitHub.cli -e --accept-source-agreements --accept-package-agreements
  $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
}
# Login — a browser opens. Complete it YOURSELF. Never paste tokens anywhere.
gh auth login --hostname github.com --git-protocol https --web
$me = gh api user --jq .login
if (-not $me) { Write-Host "Login did not finish. Run this script again." -ForegroundColor Red; pause; exit 1 }
Write-Host "Logged in as $me" -ForegroundColor Green
# Create public repo isfaky-store if needed, then push THIS folder
gh repo view "$me/isfaky-store" 2>$null | Out-Null
if ($LASTEXITCODE -ne 0) {
  Write-Host "Creating public repo isfaky-store..." -ForegroundColor Green
  gh repo create isfaky-store --public --source=. --remote=origin --push
} else {
  Write-Host "Repo exists — pushing latest commits..." -ForegroundColor Green
  if (-not (git remote)) { git remote add origin "https://github.com/$me/isfaky-store.git" }
  git push -u origin main
}
Write-Host ""
Write-Host "DONE. Repository: https://github.com/$me/isfaky-store" -ForegroundColor Green
Write-Host "Next (2 min): open https://dash.cloudflare.com -> Workers & Pages -> Create -> Pages -> Connect to Git -> select isfaky-store -> branch main, preset None, empty build command -> Deploy."
Write-Host "Your free URL will look like: https://isfaky-store.pages.dev"
pause
