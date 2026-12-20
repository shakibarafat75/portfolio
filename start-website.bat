@echo off
chcp 65001 >nul
title shakib.info.bd - local server
cd /d "%~dp0"

echo.
echo ===============================================
echo   shakib.info.bd  -  Local setup and run
echo ===============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [X] Node.js is not installed on this computer.
  echo     Please install the LTS version from https://nodejs.org
  echo     then double-click this file again.
  echo.
  start "" https://nodejs.org/en/download
  pause
  exit /b 1
)

for /f "tokens=*" %%v in ('node -v') do set NODEV=%%v
echo [OK] Node.js %NODEV% found.

if not exist "node_modules\next" (
  echo.
  echo [..] Installing packages - first time takes 2-5 minutes...
  call npm install
  if errorlevel 1 (
    echo.
    echo [X] npm install failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
) else (
  echo [OK] Packages already installed.
)

if not exist ".env.local" (
  copy ".env.example" ".env.local" >nul
  echo [OK] Created .env.local  ^(add Sanity Project ID here later^)
)

echo.
echo ===============================================
echo   Starting the website...
echo   Open in browser:  http://localhost:3000
echo   English version:  http://localhost:3000/en
echo   To stop: close this window or press Ctrl+C
echo ===============================================
echo.

start "" cmd /c "timeout /t 12 /nobreak >nul && start http://localhost:3000"
call npm run dev
pause
