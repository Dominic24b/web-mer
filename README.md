
# 🌿 Website Taman Nasional Wasur Papua

Sistem Informasi Keanekaragaman Hayati dan Daya Tarik Ekowisata untuk Taman Nasional Wasur, Papua, Indonesia.

## 🎯 Features

### 🖼️ **Mangrove Gallery Integration** (New!)
- **Interactive Mangrove Gallery** dengan gambar aerial hutan mangrove
- **Responsive Image Display** dengan modal lightbox
- **Lazy Loading** untuk performance optimal
- **Fallback Image System** untuk error handling

### 🌍 **Main Features**
- **Multi-language Support** (Indonesia & English)
- **Interactive Maps** dengan Leaflet
- **Biodiversity Information System**
- **Ecotourism Attractions**
- **Admin Panel** untuk content management
- **Responsive Design** untuk semua device

### 🗺️ **Interactive Features**
- **Zone Maps** dengan routing system
- **Wildlife Information** dengan gambar dan habitat
- **Tourism Destinations** dengan booking system
- **Hotel & Restaurant** directory
- **Cultural Experiences** dengan suku Marind

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 atau lebih baru)
- npm atau yarn

### Installation
```bash
# Clone repository
git clone git@github.com:Dominic24b/web-mer.git
cd web-mer

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── MangroveImage.tsx      # 🆕 Komponen gambar mangrove
│   │   ├── MangroveGallery.tsx    # 🆕 Gallery mangrove
│   │   ├── InteractiveMap.tsx     # Peta interaktif
│   │   └── ui/                    # UI components
│   ├── pages/
│   │   ├── HomePage.tsx           # 🔄 Updated dengan mangrove highlight
│   │   ├── GalleryPage.tsx        # 🔄 Updated dengan mangrove section
│   │   ├── BiodiversityPage.tsx   # Info keanekaragaman hayati
│   │   └── admin/                 # Admin panel
│   ├── contexts/                  # React contexts
│   ├── data/
│   │   └── mockData.ts           # 🔄 Data dengan mangrove images
│   └── utils/                    # Utility functions
├── styles/                       # CSS dan styling
└── public/
    ├── images/
    │   └── mangrove/             # 🆕 Direktori gambar mangrove
    └── ...
```

## 🌟 New Mangrove Features

### MangroveImage Component
- Responsive srcSet untuk berbagai resolusi
- Click-to-zoom dengan modal dialog
- Loading states dan error handling
- Lazy loading untuk performance

### MangroveGallery Component  
- Grid, carousel, dan masonry layouts
- Caption dan metadata support
- Integrated dengan existing ImageWithFallback

### Homepage Integration
- Dedicated mangrove highlight section
- Statistics dan call-to-action
- Seamless integration dengan ecosystem showcase

## 🛠️ Technologies

- **Frontend**: React 18 + TypeScript
- **Bundler**: Vite
- **Styling**: Tailwind CSS
- **Maps**: Leaflet + React-Leaflet  
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **Charts**: Recharts

## 📊 Data Structure

### Mangrove Images Data
```typescript
interface MangroveImageData {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
}
```

## 🎨 Design System

- **Primary Color**: Emerald (representing nature)
- **Typography**: Clean, readable fonts
- **Layout**: Card-based dengan proper spacing
- **Responsive**: Mobile-first approach

## 🔧 Development

### Available Scripts
```bash
npm run dev          # Development server
npm run build        # Production build  
npm run preview      # Preview production build
```

### Adding New Images
1. Place images in `public/images/mangrove/original/`
2. Update `mangroveImages` array in `mockData.ts`
3. Generate optimized versions for different screen sizes

## 🌐 Deployment

### Build & Deploy
```bash
# Build for production
npm run build

# Deploy to hosting service
# (Vercel, Netlify, atau hosting lainnya)
```

### Environment Variables
Buat file `.env.local` untuk konfigurasi:
```env
VITE_APP_TITLE="Taman Nasional Wasur"
VITE_API_URL="your-api-url"
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)  
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Team

- **Developer**: Dominic24b
- **Project**: Website Taman Nasional Wasur Papua
- **Original Design**: https://www.figma.com/design/weAUbuO27FQZUevThY20er/Website-Taman-Nasional-Wasur

---

🌿 **Taman Nasional Wasur** - Melestarikan Keanekaragaman Hayati Papua untuk Generasi Mendatang
  