@echo off
echo ================================================
echo    Project Management Frontend - Setup Script
echo ================================================
echo.

echo [Step 1/3] Checking Node.js installation...
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
node --version
echo.

echo [Step 2/3] Installing dependencies...
echo This may take a few minutes...
echo.
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: npm install failed!
    echo Try running: npm cache clean --force
    echo Then run this script again.
    pause
    exit /b 1
)
echo.

echo [Step 3/3] Setup complete!
echo.
echo ================================================
echo     Next Steps:
echo ================================================
echo 1. Run: npm run dev
echo 2. Open browser to: http://localhost:5173
echo 3. Login with any email/password (mock auth)
echo.
echo ================================================
pause
