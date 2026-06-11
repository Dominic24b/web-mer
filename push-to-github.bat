@echo off
echo ========================================
echo   Setup GitHub - Website Taman Nasional Wasur
echo ========================================
echo.

echo Checking Git installation...
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Git tidak ditemukan! 
    echo Silakan install Git terlebih dahulu dari: https://git-scm.com/download/win
    echo Setelah install, restart command prompt dan jalankan script ini lagi.
    pause
    exit /b 1
)

echo Git ditemukan! Melanjutkan setup...
echo.

echo Initializing Git repository...
git init

echo Adding all files...
git add .

echo Creating initial commit...
git commit -m "Initial commit: Website Taman Nasional Wasur with Mangrove Gallery"

echo Adding remote repository...
git remote add origin git@github.com:Dominic24b/web-mer.git

echo Pushing to GitHub...
git push -u origin main

echo.
echo ========================================
echo   Push ke GitHub selesai!
echo ========================================
echo Repository URL: https://github.com/Dominic24b/web-mer
echo.
pause