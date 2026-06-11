@echo off
title GitHub Setup - Website Taman Nasional Wasur
echo ========================================
echo   GitHub Setup - Website Taman Nasional Wasur
echo ========================================
echo.

echo Checking Git installation...
git --version >nul 2>&1
if %errorlevel% equ 0 (
    echo Git is installed! Proceeding with setup...
    goto :setup_git
) else (
    echo Git is NOT installed!
    echo.
    echo Please follow these steps:
    echo 1. Download Git from: https://git-scm.com/download/win
    echo 2. Install with default settings
    echo 3. Restart this command prompt
    echo 4. Run this script again
    echo.
    echo Opening download page...
    start https://git-scm.com/download/win
    pause
    exit /b 1
)

:setup_git
echo.
echo Setting up repository...

REM Check if already initialized
if exist .git (
    echo Git repository already exists.
) else (
    echo Initializing Git repository...
    git init
)

echo Adding all files...
git add .

echo Creating commit...
git commit -m "Initial commit: Website Taman Nasional Wasur with Mangrove Gallery"

echo Adding remote repository...
git remote add origin git@github.com:Dominic24b/web-mer.git 2>nul
if %errorlevel% neq 0 (
    echo Remote already exists, updating...
    git remote set-url origin git@github.com:Dominic24b/web-mer.git
)

echo.
echo Pushing to GitHub...
git push -u origin main
if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo   SUCCESS! Project uploaded to GitHub
    echo ========================================
    echo Repository: https://github.com/Dominic24b/web-mer
) else (
    echo.
    echo Push failed. Trying HTTPS...
    git remote set-url origin https://github.com/Dominic24b/web-mer.git
    git push -u origin main
    if %errorlevel% equ 0 (
        echo.
        echo ========================================
        echo   SUCCESS! Project uploaded to GitHub
        echo ========================================
        echo Repository: https://github.com/Dominic24b/web-mer
    ) else (
        echo.
        echo Push still failed. Please check:
        echo 1. Repository exists on GitHub
        echo 2. You have access permissions
        echo 3. Network connection is working
    )
)

echo.
pause