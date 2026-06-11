# 🚀 GitHub Setup - Website Taman Nasional Wasur

## ⚡ Quick Setup (Pilih salah satu)

### Opsi 1: Menggunakan Script Otomatis
```bash
# Jalankan script PowerShell
npm run github
```

### Opsi 2: Manual Setup
1. **Install Git** (jika belum ada): https://git-scm.com/download/win
2. **Restart** Command Prompt/PowerShell
3. **Jalankan commands** berikut:

```bash
# Setup Git config (sekali saja)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Initialize repository
git init
git add .
git commit -m "Initial commit: Website Taman Nasional Wasur with Mangrove Gallery"

# Connect ke GitHub
git remote add origin git@github.com:Dominic24b/web-mer.git
git push -u origin main
```

## 🔑 SSH Key Setup (Jika menggunakan SSH)

Jika menggunakan `git@github.com` (SSH), setup SSH key:

```bash
# Generate SSH key
ssh-keygen -t rsa -b 4096 -C "your.email@example.com"

# Add to ssh-agent
ssh-add ~/.ssh/id_rsa

# Copy public key
cat ~/.ssh/id_rsa.pub
```

Kemudian add public key ke GitHub Settings > SSH and GPG keys.

## 🌐 Alternative: HTTPS Setup

Jika SSH tidak bekerja, gunakan HTTPS:

```bash
git remote set-url origin https://github.com/Dominic24b/web-mer.git
git push -u origin main
```

## 📦 What Will Be Uploaded

```
✅ Source Code (src/)
✅ Components (MangroveImage, MangroveGallery)
✅ Updated Pages (HomePage, GalleryPage) 
✅ Mangrove Data Integration
✅ Public Assets Structure
✅ Build Configuration
✅ Documentation

❌ node_modules/ (ignored)
❌ dist/ (ignored)
❌ .env files (ignored)
❌ Cache files (ignored)
```

## 🎯 Repository Features

- **Clean Project Structure**
- **Mangrove Gallery Integration** 
- **Responsive Design**
- **Multi-language Support**
- **Interactive Maps**
- **Admin Panel**
- **Modern React + TypeScript**

## 🔗 After Upload

Repository akan tersedia di:
**https://github.com/Dominic24b/web-mer**

### Deploy Options
- **Vercel**: Connect GitHub repo untuk auto-deploy
- **Netlify**: Drag & drop `dist/` folder atau connect repo
- **GitHub Pages**: Enable in repository settings

---

**Ready to push to GitHub!** 🚀