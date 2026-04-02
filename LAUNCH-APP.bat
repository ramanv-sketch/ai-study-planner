@echo off
title AI Study Planner Server
color 0A
cls

echo.
echo ================================================
echo   AI STUDY PLANNER - SERVER LAUNCHER
echo ================================================
echo.

cd /d "%~dp0\backend"

echo [*] Checking Node.js...
where node >nul 2>&1
if errorlevel 1 (
    echo.
    echo [ERROR] Node.js is NOT installed!
    echo.
    echo Please download from: https://nodejs.org
    echo.
    pause
    exit /b 1
)

node --version
echo     Node.js is installed!
echo.

echo [*] Starting AI Study Planner Server...
echo.
echo ================================================
echo   SERVER RUNNING ON: http://localhost:5000
echo ================================================
echo.
echo   Open your browser and go to:
echo   http://localhost:5000
echo.
echo   Press Ctrl+C to stop the server
echo.
echo ================================================
echo.

node server.js

pause
