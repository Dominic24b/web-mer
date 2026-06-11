# PowerShell script untuk push ke GitHub
Write-Host "========================================" -ForegroundColor Green
Write-Host "   Setup GitHub - Website Taman Nasional Wasur" -ForegroundColor Green  
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Check if Git is installed
Write-Host "Checking Git installation..." -ForegroundColor Yellow
try {
    $gitVersion = git --version
    Write-Host "Git ditemukan: $gitVersion" -ForegroundColor Green
}
catch {
    Write-Host "Git tidak ditemukan!" -ForegroundColor Red
    Write-Host "Silakan install Git terlebih dahulu dari: https://git-scm.com/download/win" -ForegroundColor Yellow
    Write-Host "Setelah install, restart PowerShell dan jalankan script ini lagi." -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""

# Initialize Git repository if not already initialized
if (-not (Test-Path ".git")) {
    Write-Host "Initializing Git repository..." -ForegroundColor Yellow
    git init
} else {
    Write-Host "Git repository already initialized." -ForegroundColor Green
}

# Set up git config if not set
$userName = git config --global user.name
$userEmail = git config --global user.email

if (-not $userName -or -not $userEmail) {
    Write-Host ""
    Write-Host "Setting up Git configuration..." -ForegroundColor Yellow
    $name = Read-Host "Enter your name"
    $email = Read-Host "Enter your email"
    
    git config --global user.name "$name"
    git config --global user.email "$email"
    Write-Host "Git configuration set!" -ForegroundColor Green
}

Write-Host ""
Write-Host "Adding all files..." -ForegroundColor Yellow
git add .

Write-Host "Creating commit..." -ForegroundColor Yellow
$commitMessage = "Initial commit: Website Taman Nasional Wasur with Mangrove Gallery Integration"
git commit -m "$commitMessage"

Write-Host "Adding remote repository..." -ForegroundColor Yellow
try {
    git remote add origin git@github.com:Dominic24b/web-mer.git
}
catch {
    Write-Host "Remote origin already exists, updating..." -ForegroundColor Yellow
    git remote set-url origin git@github.com:Dominic24b/web-mer.git
}

Write-Host ""
Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
Write-Host "Note: Jika ini pertama kali menggunakan SSH, pastikan SSH key sudah di-setup!" -ForegroundColor Cyan

try {
    git push -u origin main
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "   Push ke GitHub berhasil!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "Repository URL: https://github.com/Dominic24b/web-mer" -ForegroundColor Cyan
}
catch {
    Write-Host ""
    Write-Host "Push failed. Trying with HTTPS..." -ForegroundColor Yellow
    git remote set-url origin https://github.com/Dominic24b/web-mer.git
    
    try {
        git push -u origin main
        Write-Host ""
        Write-Host "========================================" -ForegroundColor Green
        Write-Host "   Push ke GitHub berhasil (HTTPS)!" -ForegroundColor Green
        Write-Host "========================================" -ForegroundColor Green
        Write-Host "Repository URL: https://github.com/Dominic24b/web-mer" -ForegroundColor Cyan
    }
    catch {
        Write-Host ""
        Write-Host "Push failed. Please check:" -ForegroundColor Red
        Write-Host "1. Repository exists on GitHub" -ForegroundColor Yellow
        Write-Host "2. You have access to the repository" -ForegroundColor Yellow  
        Write-Host "3. SSH key is configured (for SSH) or credentials are correct (for HTTPS)" -ForegroundColor Yellow
    }
}

Write-Host ""
Read-Host "Press Enter to exit"