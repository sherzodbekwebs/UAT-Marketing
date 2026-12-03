@echo off
setlocal
cd /d "%~dp0"

where npm >nul 2>nul
if errorlevel 1 (
  echo Node.js va npm topilmadi. Avval https://nodejs.org saytidan Node.js LTS o'rnating.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Kerakli paketlar o'rnatilmoqda...
  call npm install
  if errorlevel 1 pause & exit /b 1
)

echo UzAuto TRAILER app ishga tushmoqda...
call npm run dev -- --open
pause
