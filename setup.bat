@echo off
REM Windows setup script for Debugging Exercise

echo.
echo 🚀 Debugging Exercise Setup Script for Windows
echo ================================================
echo.

REM Check if Docker is installed
docker --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker not found. Please install Docker Desktop for Windows.
    pause
    exit /b 1
)

echo ✅ Docker detected
echo.

REM Check if docker-compose is installed
docker-compose --version >nul 2>&1
if errorlevel 1 (
    echo ❌ docker-compose not found. Please ensure Docker Desktop includes Compose.
    pause
    exit /b 1
)

echo ✅ docker-compose detected
echo.

REM Get the directory of this script
setlocal enabledelayedexpansion
set "DIR=%~dp0"
cd /d "%DIR%"

echo 📁 Working directory: %DIR%
echo.

REM Build images
echo 🔨 Building Docker images...
docker-compose build

if errorlevel 1 (
    echo.
    echo ❌ Build failed. Check the error above.
    pause
    exit /b 1
)

echo.
echo ✅ Build successful!
echo.
echo ================================================
echo 🎯 Next Steps:
echo ================================================
echo.
echo 1. Start the services:
echo    docker-compose up
echo.
echo 2. Open in browser:
echo    Frontend: http://localhost:3000
echo    Backend:  http://localhost:5000
echo.
echo 3. Find and fix the 4 bugs!
echo    📖 Read the README.md for bug descriptions
echo    💡 Read DEBUGGING_TIPS.md for techniques
echo    📋 Read QUICK_REFERENCE.md for shortcuts
echo.
echo 4. Check solutions (only after you're stuck!):
echo    type SOLUTION.md
echo.
echo ================================================
echo.
pause
