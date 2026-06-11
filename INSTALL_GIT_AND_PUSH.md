# 🚀 Install Git dan Push ke GitHub

## 📥 Langkah 1: Install Git

1. **Download Git for Windows**: https://git-scm.com/download/win
2. **Jalankan installer** dengan default settings
3. **Restart** Command Prompt atau PowerShell
4. **Test installation**: buka Command Prompt baru dan ketik `git --version`

## 🔧 Langkah 2: Setup Git Configuration

Buka Command Prompt atau PowerShell sebagai Administrator, lalu jalankan:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@gmail.com"
```

## 🚀 Langkah 3: Push ke GitHub

Setelah Git terinstall, jalankan commands berikut **di folder project ini**:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Website Taman Nasional Wasur with Mangrove Gallery"

# Add remote repository
git remote add origin git@github.com:Dominic24b/web-mer.git

# Push to GitHub (SSH)
git push -u origin main
```

## 🔐 Jika SSH Error (Alternative HTTPS)

Jika SSH tidak bekerja, gunakan HTTPS:

```bash
git remote set-url origin https://github.com/Dominic24b/web-mer.git
git push -u origin main
```

## ⚡ Atau Gunakan Script Otomatis

Setelah Git terinstall, jalankan:

```bash
npm run github
```

## 🔑 Setup SSH Key (Optional tapi Recommended)

Untuk setup SSH key agar tidak perlu password setiap push:

```bash
# Generate SSH key
ssh-keygen -t rsa -b 4096 -C "your.email@gmail.com"

# Start ssh-agent
ssh-agent -s

# Add SSH key
ssh-add ~/.ssh/id_rsa

# Copy public key
cat ~/.ssh/id_rsa.pub
```

Kemudian:
1. Copy output dari `cat ~/.ssh/id_rsa.pub`
2. Go to GitHub.com > Settings > SSH and GPG keys
3. Click "New SSH key"
4. Paste public key dan save

## ✅ Verifikasi Upload

Setelah berhasil push, project akan tersedia di:
**https://github.com/Dominic24b/web-mer**

---

**🎯 Total waktu setup: 5-10 menit**