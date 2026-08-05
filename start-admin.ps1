<#
  一鍵開啟預約後台。

  流程：
    1. 檢查伺服器是否已在執行，沒有就啟動（背景、最小化）
    2. 等待首頁可連線
    3. 用預設瀏覽器開啟後台頁面

  後台網址不會出現在任何對外頁面上，這支腳本是你自己的入口。
#>

$ErrorActionPreference = "Stop"

$AppDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$Node   = "C:\Program Files\nodejs\node.exe"
$Next   = Join-Path $AppDir "node_modules\next\dist\bin\next"
$Port   = 3000
$Admin  = "http://localhost:$Port/admin/appointments"

if (-not (Test-Path $Node)) {
  Write-Host "找不到 Node.js：$Node" -ForegroundColor Red
  Write-Host "請先安裝 Node.js 20 以上：https://nodejs.org/" -ForegroundColor Yellow
  Read-Host "`n按 Enter 關閉"
  exit 1
}

if (-not (Test-Path $Next)) {
  Write-Host "找不到 Next.js，尚未安裝相依套件。" -ForegroundColor Red
  Write-Host "請先在此資料夾執行： npm ci" -ForegroundColor Yellow
  Read-Host "`n按 Enter 關閉"
  exit 1
}

$listening = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue

if ($listening) {
  Write-Host "伺服器已在執行（連接埠 $Port）。" -ForegroundColor Green
}
else {
  Write-Host "啟動伺服器中…" -ForegroundColor Cyan
  Start-Process -FilePath $Node `
                -ArgumentList @("node_modules/next/dist/bin/next", "dev", "--port", "$Port") `
                -WorkingDirectory $AppDir `
                -WindowStyle Minimized | Out-Null

  $ready = $false
  foreach ($i in 1..40) {
    Start-Sleep -Milliseconds 750
    try {
      Invoke-WebRequest "http://localhost:$Port/" -UseBasicParsing -TimeoutSec 3 | Out-Null
      $ready = $true
      break
    } catch { }
  }

  if (-not $ready) {
    Write-Host "伺服器啟動逾時，請手動檢查。" -ForegroundColor Red
    Read-Host "`n按 Enter 關閉"
    exit 1
  }
  Write-Host "伺服器已就緒。" -ForegroundColor Green
}

Write-Host "開啟後台：$Admin" -ForegroundColor Cyan
Start-Process $Admin

Write-Host ""
Write-Host "其他頁面：" -ForegroundColor DarkGray
Write-Host "  官網      http://localhost:$Port/" -ForegroundColor DarkGray
Write-Host "  電子名片  http://localhost:$Port/card" -ForegroundColor DarkGray
Write-Host "  線上預約  http://localhost:$Port/card/booking" -ForegroundColor DarkGray
Write-Host ""
Write-Host "伺服器在背景執行，關閉這個視窗不會停止它。" -ForegroundColor DarkGray
Start-Sleep -Seconds 3
