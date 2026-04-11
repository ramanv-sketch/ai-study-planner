
@echo off
title Test Server
color 0E
cls

echo.
echo ================================================
echo   TESTING IF NODE.JS WORKS
echo ================================================
echo.

cd /d "%~dp0"

echo Checking Node.js installation...
where node >nul 2>&1
if errorlevel 1 (
    echo.
    echo ❌ Node.js is NOT installed!
    echo.
    echo Download from: https://nodejs.org
    echo.
    pause
    exit /b 1
)

node --version
echo.

echo Starting minimal test server...
echo.
echo ================================================
echo   If you see "TEST SERVER RUNNING" below,
echo   then open: http://localhost:5000
echo ================================================
echo.

node test-server.js

pause
