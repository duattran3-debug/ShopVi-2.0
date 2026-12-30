$root = $PSScriptRoot
$frontend = Join-Path $root 'frontend-v2'
Get-CimInstance Win32_Process -Filter "Name='node.exe'" | Where-Object { $_.CommandLine -and $_.CommandLine.Contains($frontend) -and $_.CommandLine.Contains('vite') } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Set-Location (Join-Path $root 'backend')
docker compose down
Write-Host 'Đã tắt ShopVi. Dữ liệu demo vẫn được giữ.' -ForegroundColor Green
Read-Host 'Nhấn Enter để đóng'
