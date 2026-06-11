# 🚀 Cara Membuat dan Upload ke GitHub Repository

## 📋 **Status:** Repository `git@github.com:Dominic24b/web-mer.git` belum ada atau kosong

## **Langkah 1: Buat Repository di GitHub**

### **A. Via GitHub Website (Recommended)**
1. **Go to GitHub.com** dan login
2. **Click** tombol "+" di kanan atas → "New repository"
3. **Repository name:** `web-mer`
4. **Description:** `Website Taman Nasional Wasur Papua - Sistem Informasi Keanekaragaman Hayati`
5. **Set to Public** atau Private (pilih sesuai keinginan)
6. **JANGAN centang** "Add a README file" (karena kita sudah punya)
7. **Click** "Create repository"

### **B. Via GitHub CLI (Alternative)**
Jika punya GitHub CLI:
```bash
gh repo create Dominic24b/web-mer --public --description "Website Taman Nasional Wasur Papua"
```

## **Langkah 2: Install Git (Jika Belum Ada)**

1. **Download:** https://git-scm.com/download/win
2. **Install** dengan default settings
3. **Restart** Command Prompt/PowerShell

## **Langkah 3: Setup Git Configuration**

Buka Command Prompt baru dan jalankan:
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@gmail.com"
```

## **Langkah 4: Upload Project ke Repository**

Di folder project ini, buka Command Prompt dan jalankan:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Website Taman Nasional Wasur with Mangrove Gallery Integration"

# Add remote repository (setelah repository dibuat di step 1)
git remote add origin https://github.com/Dominic24b/web-mer.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## **🔐 Alternative: SSH Setup (Advanced)**

Jika ingin menggunakan SSH (untuk tidak perlu password):

### **Generate SSH Key:**
```bash
ssh-keygen -t rsa -b 4096 -C "your.email@gmail.com"
ssh-add ~/.ssh/id_rsa
```

### **Add to GitHub:**
1. Copy public key: `cat ~/.ssh/id_rsa.pub`
2. GitHub Settings > SSH and GPG keys > New SSH key
3. Paste key dan save

### **Use SSH URL:**
```bash
git remote set-url origin git@github.com:Dominic24b/web-mer.git
git push -u origin main
```

## **✅ Verifikasi**

Setelah berhasil upload, check:
- **Repository URL:** https://github.com/Dominic24b/web-mer
- **Files uploaded:** src/, public/, package.json, README.md, dll

## **🚨 Troubleshooting**

### **Error: Repository not found**
- Pastikan repository sudah dibuat di GitHub
- Check nama repository: `web-mer` (bukan `web-mer.git`)

### **Error: Permission denied**
- Untuk HTTPS: GitHub akan minta username/password atau token
- Untuk SSH: Pastikan SSH key sudah di-setup

### **Error: Git not recognized**
- Install Git dari link di atas
- Restart Command Prompt

## **📦 Yang Akan Terupload**

```
✅ Complete React Website
✅ Mangrove Gallery Features (NEW!)
✅ Interactive Maps
✅ Admin Panel
✅ Multi-language Support
✅ Responsive Design
✅ TypeScript + Vite
✅ Documentation
```

---

**🎯 Estimated time: 10-15 minutes**
**📞 Jika ada error, screenshot dan tanyakan!**