@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ========================================================
echo   DANG DONG BO BAN CAP NHAT MOI LEN GITHUB VA LINK WEB
echo ========================================================
git add -A
for /f "tokens=1-3 delims=/ " %%a in ('date /t') do set mydate=%%a-%%b-%%c
for /f "tokens=1-2 delims=: " %%a in ('time /t') do set mytime=%%a:%%b
git commit -m "Cap nhat giao dien va noi dung (%date% %time%)"
if errorlevel 1 (
    echo Khong co thay doi nao moi can cap nhat, hoac dang kiem tra ket noi...
)
git push origin main
echo.
echo [HOAN TAT] Da day len GitHub! Link Web Netlify se tu cap nhat sau vai giay.
timeout /t 4
