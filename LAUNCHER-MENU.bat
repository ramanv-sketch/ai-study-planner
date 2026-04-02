@echo off
setlocal enabledelayedexpansion
title AI Study Planner - Complete Setup & Launch
color 0B
mode con: cols=80 lines=40
cls

:MENU
cls
echo.
echo ═══════════════════════════════════════════════════════════════════════
echo                   AI STUDY PLANNER - LAUNCHER
echo ═══════════════════════════════════════════════════════════════════════
echo.
echo  What would you like to do?
echo.
echo  [1] Quick Start (Recommended) - Just launch the app
echo  [2] Test if Node.js works first
echo  [3] Full diagnostic - Check everything
echo  [4] Install Node.js instructions
echo  [5] View what's in this app
echo  [Q] Quit
echo.
echo ═══════════════════════════════════════════════════════════════════════
echo.
set /p choice="Enter your choice (1-5 or Q): "

if /i "%choice%"=="1" goto QUICKSTART
if /i "%choice%"=="2" goto TESTNODE
if /i "%choice%"=="3" goto DIAGNOSTIC
if /i "%choice%"=="4" goto NODEINFO
if /i "%choice%"=="5" goto FEATURES
if /i "%choice%"=="Q" exit
goto MENU

:QUICKSTART
cls
echo.
echo ═══════════════════════════════════════════════════════════════════════
echo                          QUICK START
echo ═══════════════════════════════════════════════════════════════════════
echo.

cd /d "%~dp0"

echo [1/4] Checking Node.js...
where node >nul 2>&1
if errorlevel 1 (
    color 0C
    echo.
    echo ❌ ERROR: Node.js is NOT installed!
    echo.
    echo You MUST install Node.js first.
    echo Press any key to see installation instructions...
    pause >nul
    goto NODEINFO
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VER=%%i
echo    ✅ Node.js !NODE_VER! found
echo.

echo [2/4] Navigating to backend folder...
if not exist "backend\server.js" (
    color 0C
    echo    ❌ ERROR: server.js not found!
    echo    Make sure you're running from the ai-study-planner folder
    pause
    goto MENU
)
cd backend
echo    ✅ In backend folder
echo.

echo [3/4] Installing packages (if needed)...
if not exist "node_modules" (
    echo    📦 Installing... this takes 30-60 seconds
    call npm install --loglevel=error
    if errorlevel 1 (
        color 0C
        echo.
        echo ❌ npm install failed!
        echo.
        pause
        goto MENU
    )
    echo    ✅ Packages installed!
) else (
    echo    ✅ Packages already installed
)
echo.

echo [4/4] Starting server...
echo.
echo ═══════════════════════════════════════════════════════════════════════
echo.
echo   🚀 SERVER IS STARTING...
echo.
echo   When you see "AI Study Planner Backend running", open your browser:
echo.
echo      👉  http://localhost:5000  👈
echo.
echo   Keep this window OPEN while using the app
echo   Press Ctrl+C to stop
echo.
echo ═══════════════════════════════════════════════════════════════════════
echo.

node server.js
goto END

:TESTNODE
cls
echo.
echo ═══════════════════════════════════════════════════════════════════════
echo                      TESTING NODE.JS
echo ═══════════════════════════════════════════════════════════════════════
echo.

cd /d "%~dp0"

where node >nul 2>&1
if errorlevel 1 (
    color 0C
    echo ❌ Node.js is NOT installed
    echo.
    pause
    goto NODEINFO
)

node --version
echo.
echo ✅ Node.js is installed!
echo.
echo Starting test server...
echo When it says "TEST SERVER RUNNING", open: http://localhost:5000
echo.

node test-server.js
goto END

:DIAGNOSTIC
cls
echo.
echo ═══════════════════════════════════════════════════════════════════════
echo                       FULL DIAGNOSTIC
echo ═══════════════════════════════════════════════════════════════════════
echo.

cd /d "%~dp0"

echo [CHECK 1] Node.js Installation
where node >nul 2>&1
if errorlevel 1 (
    echo ❌ FAILED - Node.js not found
    set "DIAG_STATUS=FAILED"
) else (
    for /f "tokens=*" %%i in ('node --version') do echo ✅ PASSED - %%i
)
echo.

echo [CHECK 2] npm Installation
where npm >nul 2>&1
if errorlevel 1 (
    echo ❌ FAILED - npm not found
) else (
    for /f "tokens=*" %%i in ('npm --version') do echo ✅ PASSED - npm %%i
)
echo.

echo [CHECK 3] Backend Folder
if exist "backend" (
    echo ✅ PASSED - backend folder exists
) else (
    echo ❌ FAILED - backend folder not found
    set "DIAG_STATUS=FAILED"
)
echo.

echo [CHECK 4] server.js File
if exist "backend\server.js" (
    echo ✅ PASSED - server.js found
) else (
    echo ❌ FAILED - server.js not found
    set "DIAG_STATUS=FAILED"
)
echo.

echo [CHECK 5] package.json File
if exist "backend\package.json" (
    echo ✅ PASSED - package.json found
) else (
    echo ❌ FAILED - package.json not found
)
echo.

echo [CHECK 6] Port 5000 Availability
netstat -ano | findstr ":5000" >nul 2>&1
if errorlevel 1 (
    echo ✅ PASSED - Port 5000 is available
) else (
    echo ⚠️  WARNING - Port 5000 is in use
    echo    (Server might already be running, or another app is using it)
)
echo.

echo ═══════════════════════════════════════════════════════════════════════
echo.

if defined DIAG_STATUS (
    color 0C
    echo ❌ DIAGNOSTIC FAILED
    echo.
    echo Some checks failed. Please fix the issues above.
    echo.
) else (
    color 0A
    echo ✅ ALL CHECKS PASSED!
    echo.
    echo Your system is ready to run the AI Study Planner.
    echo Press any key to return to menu and select option 1 to start.
    echo.
)

pause
goto MENU

:NODEINFO
cls
echo.
echo ═══════════════════════════════════════════════════════════════════════
echo                   HOW TO INSTALL NODE.JS
echo ═══════════════════════════════════════════════════════════════════════
echo.
echo Node.js is required to run this application.
echo.
echo INSTALLATION STEPS:
echo.
echo  1. Open your web browser
echo.
echo  2. Go to: https://nodejs.org
echo.
echo  3. Click the big green button that says "LTS" (Long Term Support)
echo.
echo  4. Download will start (about 30 MB)
echo.
echo  5. Run the downloaded installer
echo.
echo  6. Click "Next" through all the installation steps
echo     (Keep all default settings)
echo.
echo  7. When complete, RESTART YOUR COMPUTER
echo.
echo  8. After restart, run this launcher again
echo.
echo ═══════════════════════════════════════════════════════════════════════
echo.
echo Press any key to return to menu...
pause >nul
goto MENU

:FEATURES
cls
echo.
echo ═══════════════════════════════════════════════════════════════════════
echo             WHAT'S INCLUDED IN AI STUDY PLANNER
echo ═══════════════════════════════════════════════════════════════════════
echo.
echo ✨ CORE FEATURES:
echo    • Intelligent 14-day study plan generation
echo    • Subject difficulty-based scheduling
echo    • Session completion tracking
echo.
echo 🎮 GAMIFICATION:
echo    • XP System (10 XP per 25 minutes)
echo    • 10 Levels (Novice → Mythical)
echo    • 16 Achievement Badges
echo    • Daily Challenges with bonus XP
echo    • Reward Store (8 items to purchase)
echo.
echo 📊 ANALYTICS:
echo    • Total study hours tracking
echo    • Subject distribution charts
echo    • Weekly breakdown
echo    • Progress statistics
echo.
echo 💾 DATA PERSISTENCE:
echo    • Auto-save every 30 seconds
echo    • File-based JSON storage
echo    • Survives server restarts
echo.
echo 🌐 USER INTERFACE:
echo    • Beautiful animated backgrounds
echo    • Responsive design (mobile-friendly)
echo    • Real-time notifications
echo    • 3 pages (Home, Profile, Rewards)
echo.
echo ═══════════════════════════════════════════════════════════════════════
echo.
echo Press any key to return to menu...
pause >nul
goto MENU

:END
echo.
echo Server stopped.
pause
exit
