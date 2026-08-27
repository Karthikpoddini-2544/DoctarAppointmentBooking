@echo off
title Book a Doctor - App Launcher
cd /d "%~dp0"

echo.
echo  ==========================================
echo   Book a Doctor - Starting the app...
echo  ==========================================
echo.

where npm >nul 2>nul
if errorlevel 1 (
    echo  [ERROR] npm was not found.
    echo  Please install Node.js first from: https://nodejs.org
    echo.
    pause
    exit /b 1
)

echo  Your browser will open at http://localhost:5173
echo  Keep this window open while you use the app.
echo.
echo  To stop the app, close this window.
echo.

call npm run dev

echo.
echo  The app has stopped. You can close this window.
pause
