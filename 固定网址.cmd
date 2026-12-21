@echo off
cd /d "%~dp0"
echo ============================================================
echo  Cat Fight: Happy Garden  -  fixed public URL
echo  https://catfight2026.serveousercontent.com/garden.html
echo ============================================================
echo.
netstat -ano | findstr /R /C:":2567 .*LISTENING" >nul 2>nul
if errorlevel 1 (
  echo [1/2] starting game server on port 2567 ...
  start "catfight-server" cmd /k "node_modules\.bin\tsx.cmd server\index.ts"
  timeout /t 3 /nobreak >nul
) else (
  echo [1/2] game server already running on 2567
)
echo [2/2] starting fixed public tunnel (auto-reconnect) ...
start "catfight-tunnel" powershell -NoExit -ExecutionPolicy Bypass -File "tools\serveo-tunnel.ps1"
echo.
echo Fixed link: https://catfight2026.serveousercontent.com/garden.html
echo First visit shows an English warning page: click "Continue to Site".
echo Keep this PC on and the two windows open; rerun this file to restore.
timeout /t 8 /nobreak >nul