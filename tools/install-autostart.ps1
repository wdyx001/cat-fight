# Adds the fixed-URL startup script to the current user's Startup folder
# (starts the game server + Serveo tunnel minimized at login).
# Remove "<Startup>\CatFight-FixedURL.cmd" to disable auto-start.
$ErrorActionPreference = "Stop"
$projectDir = Split-Path -Parent $PSScriptRoot
$startup = [Environment]::GetFolderPath("Startup")
$target = Join-Path $startup "CatFight-FixedURL.cmd"
$content = @"
@echo off
cd /d "$projectDir"
netstat -ano | findstr /R /C:":2567 .*LISTENING" >nul 2>nul
if errorlevel 1 start /min "catfight-server" cmd /c "node_modules\.bin\tsx.cmd server\index.ts"
start /min "catfight-tunnel" powershell -ExecutionPolicy Bypass -File "tools\serveo-tunnel.ps1"
"@
[System.IO.File]::WriteAllText($target, $content, [System.Text.Encoding]::GetEncoding(936))
Write-Host "Startup entry written: $target"
Write-Host "Fixed URL: https://catfight2026.serveousercontent.com/garden.html"
