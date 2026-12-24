$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
function Fail($m) { Write-Host "`n[LỖI] $m" -ForegroundColor Red; Read-Host "Nhấn Enter để đóng"; exit 1 }
function Step($m) { Write-Host "`n==> $m" -ForegroundColor Cyan }

Step "Kiểm tra Node.js và Docker"
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { Fail "Chưa cài Node.js. Tải tại https://nodejs.org/en/download rồi chạy lại." }
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) { Fail "Chưa cài Docker Desktop. Tải tại https://www.docker.com/products/docker-desktop/ rồi chạy lại." }
docker info *> $null
if ($LASTEXITCODE -ne 0) { Fail "Docker Desktop chưa chạy. Hãy mở Docker Desktop, đợi Engine running (màu xanh) rồi chạy lại." }

Step "Chạy backend (lần đầu mất vài phút, hãy đợi)"
Set-Location "$root\backend"
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
# Work around a Buildx/Compose Windows fs.read entitlement mismatch for this build only.
$env:BUILDX_BAKE_ENTITLEMENTS_FS = '0'
 # Docker Desktop can fail to resolve build contexts below paths with Vietnamese
 # characters/spaces. Map the project root to a temporary free drive for Compose.
$mappedDrive = @('Z','Y','X','W','V') | Where-Object { -not (Test-Path "${_}:") } | Select-Object -First 1
if (-not $mappedDrive) { Fail "Không còn ký tự ổ đĩa trống để chạy Docker. Hãy đóng ổ đĩa ảo không dùng rồi thử lại." }
subst "${mappedDrive}:" "$root" | Out-Null
if ($LASTEXITCODE -ne 0) { Fail "Không thể tạo đường dẫn tạm cho Docker." }
try {
  Set-Location "${mappedDrive}:\backend"
  docker compose up -d --build
  $composeExitCode = $LASTEXITCODE
} finally {
  Set-Location $root
  subst "${mappedDrive}:" /d | Out-Null
}
Remove-Item Env:BUILDX_BAKE_ENTITLEMENTS_FS -ErrorAction SilentlyContinue
if ($composeExitCode -ne 0) { Fail "docker compose báo lỗi. Cuộn lên xem nội dung lỗi." }

Step "Đợi backend sẵn sàng"
$ok = $false
for ($i = 0; $i -lt 120; $i++) {
  try { $h = Invoke-RestMethod http://localhost:3000/api/v1/health -TimeoutSec 3; if ($h.status -eq 'ok') { $ok = $true; break } } catch {}
  Start-Sleep -Seconds 5
}
if (-not $ok) { Fail "Backend chưa sẵn sàng sau 10 phút. Chạy 'docker compose logs api' trong thư mục backend để xem lỗi." }
Write-Host "Backend OK" -ForegroundColor Green

Step "Chuẩn bị frontend"
Set-Location "$root\frontend"
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
if (-not (Test-Path 'node_modules\.bin\vite.cmd')) { npm ci; if ($LASTEXITCODE -ne 0) { Fail "npm ci báo lỗi." } }

Step "Mở frontend"
$oldPreview = docker ps -aq --filter 'name=^ecommerce-ai-web-preview$'
if ($oldPreview) { docker rm -f ecommerce-ai-web-preview | Out-Null }
Start-Process cmd -ArgumentList '/k', 'title ShopVi frontend && npm run dev -- --host 127.0.0.1 --port 5173 --strictPort' -WorkingDirectory "$root\frontend"
$webReady = $false
for ($i = 0; $i -lt 30; $i++) {
  try {
    $page = Invoke-WebRequest http://localhost:5173 -UseBasicParsing -TimeoutSec 2
    if ($page.Content -match '/@vite/client') { $webReady = $true; break }
  } catch {}
  Start-Sleep -Seconds 1
}
if (-not $webReady) { Fail "Frontend chưa chạy trên cổng 5173. Kiểm tra cửa sổ ShopVi frontend để xem lỗi npm/Vite." }
Start-Process http://localhost:5173
Write-Host "`nXong! Trình duyệt đã mở http://localhost:5173" -ForegroundColor Green
Write-Host "Đăng nhập: customer1@shop.test / 123456  (seller1@shop.test, admin@shop.test)"
Write-Host "Để tắt: chạy file DUNG.bat" 
Read-Host "Nhấn Enter để đóng cửa sổ này (web vẫn chạy)"
