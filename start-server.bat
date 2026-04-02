@echo off
cls
echo ========================================
echo   AI Study Planner - Server Launcher
echo ========================================
echo.

cd /d "%~dp0"

echo [1/3] Checking Node.js installation...
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please download and install from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)
echo     Node.js found!

echo.
echo [2/3] Installing dependencies...
cd backend
if not exist "node_modules" (
    echo     Running npm install...
    call npm install --silent
) else (
    echo     Dependencies already installed!
)

echo.
echo [3/3] Starting server...
echo.
echo ========================================
echo   Server is starting on port 5000
echo   Open browser to: http://localhost:5000
echo ========================================
echo.
echo Press Ctrl+C to stop the server
echo.

node server.js

pause
