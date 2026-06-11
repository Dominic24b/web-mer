# Setup GitHub Repository - Web Merauke

## Langkah 1: Install Git (Jika Belum Ada)
1. Download Git dari: https://git-scm.com/download/win
2. Install dengan default settings
3. Restart terminal/command prompt

## Langkah 2: Setup Git Configuration
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## Langkah 3: Initialize dan Push ke GitHub
```bash
# Initialize git repository
git init

# Add all files to staging
git add .

# Create initial commit
git commit -m "Initial commit: Website Taman Nasional Wasur with Mangrove Gallery"

# Add remote GitHub repository
git remote add origin git@github.com:Dominic24b/web-mer.git

# Push to GitHub
git push -u origin main
```

## Langkah 4: Jika Ada Error SSH Key
Jika menggunakan SSH (git@github.com), pastikan SSH key sudah di-setup:

```bash
# Generate SSH key (jika belum ada)
ssh-keygen -t rsa -b 4096 -C "your.email@example.com"

# Add SSH key to ssh-agent
ssh-add ~/.ssh/id_rsa

# Copy public key dan tambahkan ke GitHub Settings > SSH Keys
cat ~/.ssh/id_rsa.pub
```

Atau gunakan HTTPS sebagai alternatif:
```bash
git remote set-url origin https://github.com/Dominic24b/web-mer.git
```

## File Structure yang akan di-push:
```
Website Taman Nasional Wasur/
├── .kiro/                     # Kiro specs
├── public/                    # Static assets
├── src/                       # Source code
│   ├── app/
│   │   ├── components/        # React components
│   │   │   ├── MangroveImage.tsx      # ✨ New
│   │   │   ├── MangroveGallery.tsx    # ✨ New
│   │   │   └── ...
│   │   ├── pages/             # Page components
│   │   │   ├── HomePage.tsx   # ✨ Updated with Mangrove
│   │   │   ├── GalleryPage.tsx # ✨ Updated with Mangrove
│   │   │   └── ...
│   │   └── data/
│   │       └── mockData.ts    # ✨ Updated with Mangrove data
│   └── styles/
├── package.json
├── vite.config.ts
└── README.md
```

## Features yang akan di-push:
✅ Website Taman Nasional Wasur  
✅ Mangrove Image Gallery Integration  
✅ Responsive Design  
✅ Interactive Maps  
✅ Admin Panel  
✅ Multi-language Support (ID/EN)  
✅ Clean Project Structure  