@echo off
cd /d "%~dp0"
echo [1/2] starting game server on port 2567 ...
start "catfight-server" cmd /k "node_modules\.bin\tsx.cmd server\index.ts"
timeout /t 3 /nobreak >nul
echo [2/2] starting temporary shared tunnel (Pinggy, about 60 minutes) ...
start "catfight-tunnel" cmd /k "node tools\share-tunnel.mjs 2567"
echo Copy the https://.../garden.html URL printed in the tunnel window.
timeout /t 8 /nobreak >nul