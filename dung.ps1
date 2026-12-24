Get-CimInstance Win32_Process -Filter "Name='cmd.exe'" | Where-Object { $_.CommandLine -like '*ShopAI frontend*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Get-Process node -ErrorAction SilentlyContinue | Where-Object { $_.Path -and (Get-CimInstance Win32_Process -Filter "ProcessId=$($_.Id)").CommandLine -like '*vite*' } | Stop-Process -Force -ErrorAction SilentlyContinue
Set-Location "$PSScriptRoot\backend"
docker compose down
Write-Host "Đã tắt. Dữ liệu demo vẫn được giữ." -ForegroundColor Green
Read-Host "Nhấn Enter để đóng"
