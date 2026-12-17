Set-Location -LiteralPath $PSScriptRoot
Write-Host "==============================================================" -ForegroundColor Magenta
Write-Host "  SAKURA FLASH - CHE DO TU DONG DONG BO LEN LINK WEB DANG BAT" -ForegroundColor Magenta
Write-Host "==============================================================" -ForegroundColor Magenta
Write-Host "Dang theo doi thu muc: $PSScriptRoot"
Write-Host "Moi khi ban sua file va bam Ctrl + S, he thong se tu dong day len GitHub va cap nhat link Web."
Write-Host "(De tat che do nay, ban chi can dong cua so nay lai)."
Write-Host ""

while ($true) {
    Start-Sleep -Seconds 3
    $changes = git status --porcelain
    if ($changes) {
        # Cho them 2 giay de dam bao ban da luu xong toan bo cac file
        Start-Sleep -Seconds 2
        $ts = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
        Write-Host "[$ts] Phat hien thay doi moi -> Dang dong bo len Web..." -ForegroundColor Cyan
        git add -A | Out-Null
        git commit -m "Auto-sync update ($ts)" | Out-Null
        git push origin main
        if ($LASTEXITCODE -eq 0) {
            Write-Host "[$ts] Da dong bo thanh cong! Link Web se cap nhat sau 5-10 giay." -ForegroundColor Green
        } else {
            Write-Host "[$ts] Chua day duoc len GitHub (kiem tra ket noi mang)." -ForegroundColor Red
        }
        Write-Host ""
    }
}
