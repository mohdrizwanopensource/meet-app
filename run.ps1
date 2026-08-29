param (
    [Parameter(Position = 0)]
    [ValidateSet("all", "livekit", "backend", "frontend", "build")]
    [string]$Target = "all"
)

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "         Google Meet Web Stack           " -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan

switch ($Target) {
    "livekit" {
        if (Test-Path "$PSScriptRoot\livekit-server.exe") {
            Write-Host "[LiveKit] Starting local livekit-server.exe..." -ForegroundColor Green
            & "$PSScriptRoot\livekit-server.exe" --dev --keys "devkey: secret"
        } else {
            Write-Host "[LiveKit] Launching LiveKit server container via Docker..." -ForegroundColor Green
            docker compose up -d
        }
    }
    "backend" {
        Write-Host "[Backend] Starting Rust Axum backend on http://localhost:3000..." -ForegroundColor Green
        Set-Location "$PSScriptRoot\meet-backend"
        cargo run
    }
    "frontend" {
        Write-Host "[Frontend] Starting Svelte 5 frontend on http://localhost:5173..." -ForegroundColor Green
        Set-Location "$PSScriptRoot\meet-frontend"
        pnpm.cmd dev --host
    }
    "build" {
        Write-Host "[Build] Building backend and frontend..." -ForegroundColor Green
        Set-Location "$PSScriptRoot\meet-backend"
        cargo build --release
        Set-Location "$PSScriptRoot\meet-frontend"
        pnpm.cmd build
    }
    "all" {
        Write-Host "Starting stack..." -ForegroundColor Green
        # Try launching docker if available
        if (Get-Command docker -ErrorAction SilentlyContinue) {
            Write-Host "[1/3] Starting LiveKit SFU via docker compose..." -ForegroundColor Yellow
            docker compose up -d
        } else {
            Write-Host "[Info] Docker not detected. If using LiveKit Cloud, set LIVEKIT_URL and keys in environment." -ForegroundColor DarkYellow
        }

        Write-Host "[2/3] Starting Rust Backend..." -ForegroundColor Yellow
        Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\meet-backend'; cargo run"

        Write-Host "[3/3] Starting Svelte Frontend..." -ForegroundColor Yellow
        Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\meet-frontend'; pnpm.cmd dev --host"

        Write-Host "Stack initiated! Frontend will be available at: http://localhost:5173" -ForegroundColor Green
    }
}
