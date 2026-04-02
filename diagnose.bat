@echo off
echo ==========================================
echo   AI Study Planner - Diagnostic Tool
echo ==========================================
echo.

echo [Step 1] Checking Node.js...
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ❌ PROBLEM: Node.js is NOT installed
    echo.
    echo SOLUTION:
    echo 1. Go to: https://nodejs.org/
    echo 2. Download the LTS version
    echo 3. Install it
    echo 4. Restart this script
    echo.
    pause
    exit /b 1
) else (
    echo ✅ Node.js is installed
    node --version
)

echo.
echo [Step 2] Checking if backend folder exists...
if exist "backend" (
    echo ✅ Backend folder found
) else (
    echo ❌ PROBLEM: Backend folder not found
    echo Make sure you're running this from: ai-study-planner folder
    pause
    exit /b 1
)

echo.
echo [Step 3] Checking server.js file...
if exist "backend\server.js" (
    echo ✅ server.js found
) else (
    echo ❌ PROBLEM: server.js not found in backend folder
    pause
    exit /b 1
)

echo.
echo [Step 4] Checking npm...
where npm >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ❌ PROBLEM: npm is NOT available
    echo npm should come with Node.js
    echo Please reinstall Node.js
    pause
    exit /b 1
) else (
    echo ✅ npm is available
    npm --version
)

echo.
echo [Step 5] Checking port 5000...
netstat -ano | findstr ":5000" >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo ⚠️  WARNING: Port 5000 is already in use
    echo You may need to:
    echo - Close any other programs using port 5000
    echo - Or the server might already be running
    echo.
) else (
    echo ✅ Port 5000 is available
)

echo.
echo ==========================================
echo   Diagnostic Complete!
echo ==========================================
echo.
echo If all checks passed, try running:
echo   start-server.bat
echo.
pause
