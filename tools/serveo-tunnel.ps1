# 固定公网隧道：把本机 2567 端口映射到 https://catfight2026.serveousercontent.com
# 使用已登记到 Serveo 账号的 SSH 密钥（~/.ssh/serveo_catfight）。
# 断线后每 5 秒自动重连；关闭窗口即停止隧道。电脑需要保持开机。
$ErrorActionPreference = "Continue"
$key = Join-Path $env:USERPROFILE ".ssh\serveo_catfight"
$publicHost = "catfight2026.serveousercontent.com"
$localPort = 2567

if (-not (Test-Path $key)) {
  Write-Host "找不到 SSH 密钥 $key，请重新生成并在 https://console.serveo.net/ssh/keys 登记。"
  exit 1
}

while ($true) {
  Write-Host ("[{0}] 正在连接固定隧道 https://{1} ..." -f (Get-Date -Format "HH:mm:ss"), $publicHost)
  ssh -i $key -T `
    -o StrictHostKeyChecking=accept-new `
    -o UserKnownHostsFile=NUL `
    -o ServerAliveInterval=30 `
    -o ServerAliveCountMax=3 `
    -o ExitOnForwardFailure=yes `
    -R "${publicHost}:80:127.0.0.1:${localPort}" `
    serveo.net
  Write-Host ("[{0}] 隧道断开，5 秒后自动重连..." -f (Get-Date -Format "HH:mm:ss"))
  Start-Sleep -Seconds 5
}
