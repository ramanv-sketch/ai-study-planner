@echo off
title AI Study Planner Server
color 0A
cls

echo.
echo  ============================================
echo     AI STUDY PLANNER - SIMPLE LAUNCHER
echo  ============================================
echo.

REM Check if we're in the right directory
if not exist "backend\server.js" (
    echo ERROR: Cannot find backend\server.js
    echo.
    echo Please run this from the ai-study-planner folder
    echo Current location: %CD%
    echo.
    pause
    exit /b 1
)

echo  Step 1: Checking Node.js...
where node >nul 2>&1
if errorlevel 1 (
    echo.
    echo  *** NODE.JS NOT FOUND ***
    echo.
    echo  Please install Node.js:
    echo  1. Visit: https://nodejs.org
    echo  2. Download LTS version
    echo  3. Install and restart computer
    echo.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo  Found: %NODE_VERSION%
echo.

echo  Step 2: Moving to backend folder...
cd backend
echo  Current directory: %CD%
echo.

echo  Step 3: Installing packages (first time only)...
if not exist "node_modules" (
    echo  This will take 30-60 seconds...
    call npm install
    echo.
    echo  Packages installed!
) else (
    echo  Packages already installed!
)
echo.

echo  Step 4: Starting server...
echo.
echo  ============================================
echo     SERVER IS STARTING...
echo  ============================================
echo.
echo  When you see "Server running on port 5000"
echo  Open your browser to:
echo.
echo      http://localhost:5000
echo.
echo  Keep this window OPEN while using the app
echo  Press Ctrl+C to stop the server
echo.
echo  ============================================
echo.

node server.js

echo.
echo Server stopped.
pause
