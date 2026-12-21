@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo ============================================================
echo  猫咪打架：幸福花园 v1.0  -  一键开启公网分享
echo ============================================================
echo.
echo [1/2] 正在启动游戏服务器（端口 2567）...
start "猫咪打架-服务器" cmd /k "node_modules\.bin\tsx.cmd server\index.ts"
timeout /t 3 /nobreak >nul
echo [2/2] 正在开启公网通道（Pinggy，支持联机 WebSocket）...
start "猫咪打架-公网通道" cmd /k "node tools\share-tunnel.mjs 2567"
echo.
echo 稍等几秒，在「猫咪打架-公网通道」窗口里复制 https://... 开头、以
echo /garden.html 结尾的整条地址发给朋友即可。
echo.
echo 注意：
echo   - 本机需要开机、这两个窗口不能关闭，链接才有效；关掉后重开，网址会变。
echo   - 该通道支持联机猫猫斗（WebSocket）；Pinggy 免费版约 60 分钟自动断开，
echo     断开后重新运行本脚本即可得到新链接。
echo   - 想要固定网址，需要把服务部署到公网服务器，或使用注册账号的隧道服务。
echo.
pause
