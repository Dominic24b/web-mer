import React from 'react';
import { Plus, Zap } from 'lucide-react';
import { useAdmin } from '../../contexts/AdminContext';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { toast } from 'sonner';

export function QuickArticleDemo() {
  const { addArticle } = useAdmin();

  const demoArticles = [
    {
      judul: "Penemuan Spesies Baru di Wasur",
      kategori: "Konservasi",
      penulis: "Tim Peneliti Wasur",
      ringkasan: "Para peneliti menemukan spesies burung baru yang belum pernah ditemukan sebelumnya di kawasan hutan mangrove Taman Nasional Wasur.",
      konten: `Tim peneliti dari Universitas Papua berhasil menemukan spesies burung baru yang belum pernah ditemukan sebelumnya di kawasan hutan mangrove Taman Nasional Wasur.

## Penemuan Mengejutkan

Spesies baru ini ditemukan pada ekspedisi penelitian bulan lalu di zona hutan mangrove bagian timur. Burung ini memiliki karakteristik unik dengan bulu berwarna hijau metalik dan suara kicauan yang berbeda dari spesies lainnya.

## Karakteristik Spesies Baru

- **Nama Ilmiah**: Paradisaea wasurensis (nama sementara)
- **Habitat**: Hutan mangrove pesisir
- **Ukuran**: 25-30 cm
- **Ciri Khas**: Bulu hijau metalik dengan ekor panjang

## Dampak Konservasi

Penemuan ini menambah kekayaan biodiversitas Wasur dan memperkuat argumen untuk perlindungan kawasan yang lebih ketat. Spesies ini kemungkinan endemik dan hanya ditemukan di Wasur.

Penelitian lebih lanjut sedang dilakukan untuk memahami perilaku dan kebutuhan habitat spesies baru ini.`,
      foto: "https://images.unsplash.com/photo-1652208991773-e3ab21de7056?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJkJTIwb2YlMjBwYXJhZGlzZSUyMGNvbG9yZnVsfGVufDF8fHx8MTc3MjczNTMzM3ww&ixlib=rb-4.1.0&q=80&w=1080",
      status: "published" as const
    },
    {
      judul: "Festival Budaya Marind 2026",
      kategori: "Budaya",
      penulis: "Kepala Desa Yanggandur",
      ringkasan: "Suku Marind akan mengadakan festival budaya tahunan untuk memperkenalkan tradisi dan kearifan lokal kepada pengunjung Taman Nasional Wasur.",
      konten: `Suku Marind akan mengadakan festival budaya tahunan yang akan berlangsung selama tiga hari di Desa Yanggandur, kawasan Taman Nasional Wasur.

## Acara Festival

Festival ini akan menampilkan berbagai kegiatan budaya tradisional:

### Hari Pertama - Upacara Pembukaan
- Tarian tradisional Marind
- Upacara adat penyambutan tamu
- Pameran kerajinan tangan

### Hari Kedua - Workshop Budaya
- Belajar membuat kerajinan tradisional
- Memasak makanan khas Marind
- Bercerita tentang legenda lokal

### Hari Ketiga - Penutupan
- Pertunjukan musik tradisional
- Pameran hasil workshop
- Upacara penutupan

## Tujuan Festival

Festival ini bertujuan untuk:
- Melestarikan budaya Marind
- Memperkenalkan tradisi kepada generasi muda
- Meningkatkan kesadaran wisatawan tentang kearifan lokal
- Mendukung ekonomi masyarakat lokal

Pengunjung dapat mendaftar melalui kantor Taman Nasional Wasur atau langsung ke Desa Yanggandur.`,
      foto: "https://images.unsplash.com/photo-1759222051360-150632bb56c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpZ2Vub3VzJTIwY3VsdHVyZSUyMHBhcHVhfGVufDF8fHx8MTc3MjczNTMyOHww&ixlib=rb-4.1.0&q=80&w=1080",
      status: "published" as const
    },
    {
      judul: "Panduan Fotografi Satwa di Wasur",
      kategori: "Panduan",
      penulis: "Fotografer Alam Professional",
      ringkasan: "Tips dan trik untuk mengambil foto satwa liar yang menakjubkan di Taman Nasional Wasur tanpa mengganggu habitat alami mereka.",
      konten: `Fotografi satwa liar di Taman Nasional Wasur memerlukan teknik khusus dan etika yang tepat untuk mendapatkan hasil terbaik tanpa mengganggu kehidupan satwa.

## Peralatan yang Dibutuhkan

### Kamera dan Lensa
- Kamera DSLR atau mirrorless
- Lensa telephoto 300-600mm
- Tripod yang stabil
- Extra battery dan memory card

### Aksesoris Tambahan
- Tas kamera waterproof
- Lens hood untuk mengurangi flare
- Remote shutter atau intervalometer

## Teknik Fotografi

### Golden Hour
Waktu terbaik untuk fotografi satwa adalah:
- Pagi: 06:00 - 08:00
- Sore: 16:00 - 18:00

### Pengaturan Kamera
- **Mode**: Shutter Priority (S/Tv)
- **Shutter Speed**: Minimal 1/500s untuk burung
- **ISO**: 400-1600 tergantung cahaya
- **Focus**: Continuous AF (AI Servo/AF-C)

## Etika Fotografi Satwa

### Jaga Jarak Aman
- Burung: minimal 10 meter
- Mamalia besar: minimal 25 meter
- Jangan pernah mengejar atau mengikuti satwa

### Hormati Habitat
- Jangan merusak vegetasi untuk mendapatkan angle
- Tidak membuat suara keras
- Jangan menggunakan flash

## Lokasi Terbaik

### Untuk Bird Photography
- Hutan mangrove (pagi hari)
- Tepi danau Rombebai
- Jalur trekking hutan hujan

### Untuk Mamalia
- Savana (sore hari)
- Dekat sumber air
- Area camping yang tenang

## Tips Khusus Wasur

1. **Cuaca Tropis**: Selalu siapkan pelindung hujan
2. **Kelembaban Tinggi**: Gunakan silica gel di tas kamera
3. **Serangga**: Bawa obat nyamuk yang tidak berbau
4. **Pemandu Lokal**: Selalu gunakan jasa pemandu untuk keamanan

Ingat, foto terbaik adalah yang diambil dengan menghormati alam dan tidak mengganggu kehidupan satwa liar.`,
      foto: "https://images.unsplash.com/photo-1760612378456-0407820495d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXB1YSUyMG5hdHVyZSUyMHBob3RvZ3JhcGh5JTIwd2lsZGxpZmV8ZW58MXx8fHwxNzcyNzM1NjM4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      status: "published" as const
    }
  ];

  const handleAddDemoArticle = (article: any) => {
    addArticle(article);
    toast.success(`Artikel "${article.judul}" berhasil ditambahkan dan langsung tampil di website!`);
  };

  return (
    <Card className="border-blue-200 bg-blue-50">
      <CardHeader>
        <CardTitle className="flex items-center text-blue-800">
          <Zap className="h-5 w-5 mr-2" />
          Demo: Tambah Artikel Cepat
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-blue-700 mb-4">
          Klik tombol di bawah untuk menambahkan artikel demo dan lihat bagaimana artikel langsung muncul di halaman blog website!
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {demoArticles.map((article, index) => (
            <div key={index} className="bg-white rounded-lg p-4 border">
              <h4 className="font-semibold text-sm mb-2 line-clamp-2">{article.judul}</h4>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600">{article.kategori}</span>
                <Button
                  size="sm"
                  onClick={() => handleAddDemoArticle(article)}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Plus className="h-3 w-3 mr-1" />
                  Tambah
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 p-3 bg-white/50 rounded-lg">
          <p className="text-xs text-blue-600">
            💡 <strong>Tip:</strong> Setelah menambahkan artikel, buka halaman Blog di tab baru untuk melihat artikel baru langsung muncul!
          </p>
        </div>
      </CardContent>
    </Card>
  );
}