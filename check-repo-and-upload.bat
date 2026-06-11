@echo off
title Create and Upload to GitHub - Website Taman Nasional Wasur
color 0A
echo ================================================
echo   Create and Upload to GitHub Repository
echo   Website Taman Nasional Wasur Papua
echo ================================================
echo.

REM Check Git installation
echo [1/5] Checking Git installation...
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Git is NOT installed!
    echo.
    echo Please install Git first:
    echo 1. Download: https://git-scm.com/download/win
    echo 2. Install with default settings
    echo 3. Restart Command Prompt
    echo 4. Run this script again
    echo.
    start https://git-scm.com/download/win
    pause
    exit /b 1
)
echo ✅ Git is installed!

REM Check if repository directory exists
echo.
echo [2/5] Checking repository setup...
if not exist .git (
    echo 📁 Initializing Git repository...
    git init
    echo ✅ Repository initialized!
) else (
    echo ✅ Git repository already exists!
)

REM Add files
echo.
echo [3/5] Adding files...
git add .
echo ✅ All files added!

REM Create commit
echo.
echo [4/5] Creating commit...
git commit -m "Initial commit: Website Taman Nasional Wasur with Mangrove Gallery Integration"
if %errorlevel% equ 0 (
    echo ✅ Commit created!
) else (
    echo ⚠️ No changes to commit (might be already committed)
)

REM Setup remote and push
echo.
echo [5/5] Pushing to GitHub...
echo.
echo ⚠️  IMPORTANT: Make sure you have created the repository on GitHub first!
echo    Repository name: web-mer
echo    URL: https://github.com/Dominic24b/web-mer
echo.
pause

REM Try HTTPS first (more reliable)
echo Trying with HTTPS...
git remote remove origin 2>nul
git remote add origin https://github.com/Dominic24b/web-mer.git
git branch -M main
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ================================================
    echo   🎉 SUCCESS! Project uploaded to GitHub!
    echo ================================================
    echo.
    echo 🌐 Repository URL: https://github.com/Dominic24b/web-mer
    echo 📁 Files uploaded: Complete React website with Mangrove Gallery
    echo 🚀 Ready for deployment: Vercel, Netlify, or GitHub Pages
    echo.
) else (
    echo.
    echo ❌ Upload failed! Possible issues:
    echo 1. Repository doesn't exist on GitHub yet
    echo 2. Wrong repository name or URL
    echo 3. Authentication problem
    echo.
    echo 🔧 Quick fix:
    echo 1. Go to https://github.com/Dominic24b
    echo 2. Create new repository named 'web-mer'
    echo 3. Run this script again
    echo.
)

echo.
echo 📊 Project Statistics:
echo - React + TypeScript website
echo - Mangrove Gallery integration (NEW!)
echo - Interactive maps with Leaflet
echo - Multi-language support (ID/EN)
echo - Admin panel included
echo - Responsive design
echo.
pause