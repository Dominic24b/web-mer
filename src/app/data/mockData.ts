// Mock data berdasarkan ERD Taman Nasional Wasur

export interface Zona {
  id_zona: string;
  nama_zona: string;
  tipe_zona: string;
  luas_zona: number;
  deskripsi: string;
  koordinat_pusat?: string;
}

export interface Destinasi {
  id_destinasi: string;
  nama_destinasi: string;
  kategori: string;
  deskripsi: string;
  lokasi_koordinat: string;
  luas_area: number;
  aksesibilitas: string;
  foto: string;
}

export interface Hotel {
  id_hotel: string;
  nama_hotel: string;
  rating: number;
  kategori: string;
  deskripsi: string;
  lokasi_koordinat: string;
  harga_range: string;
  fasilitas: string[];
  foto: string;
}

export interface Restoran {
  id_restoran: string;
  nama_restoran: string;
  rating: number;
  kategori: string;
  deskripsi: string;
  lokasi_koordinat: string;
  jam_buka: string;
  speciality: string[];
  foto: string;
}

export interface Aktivitas {
  id_aktivitas: string;
  nama_aktivitas: string;
  deskripsi: string;
  durasi_estimasi_jam: number;
  kategori: string;
}

export interface DestinasiAktivitas {
  id_destinasi_aktivitas: string;
  id_destinasi: string;
  id_aktivitas: string;
  keterangan: string;
}

export interface Booking {
  id_kunjungan: string;
  id_pengunjung: string;
  id_destinasi: string;
  tanggal_kunjungan: string;
  jumlah_peserta: number;
  total_biaya: number;
  status: string;
}

export interface Pengunjung {
  id_pengunjung: string;
  nama_pengunjung: string;
  no_identitas: string;
  no_telepon: string;
  email: string;
  kewarganegaraan: string;
}

export const zonas: Zona[] = [
  {
    id_zona: "ZN001",
    nama_zona: "Pusat Kota Merauke",
    tipe_zona: "Urban Area",
    luas_zona: 50,
    deskripsi: "Area pusat kota dengan berbagai fasilitas wisata, hotel, dan restoran",
    koordinat_pusat: "-8.4833°S, 140.4167°E"
  },
  {
    id_zona: "ZN002",
    nama_zona: "Area Pantai Merauke",
    tipe_zona: "Coastal Area",
    luas_zona: 200,
    deskripsi: "Kawasan pantai dengan berbagai pantai wisata dan aktivitas air",
    koordinat_pusat: "-8.5200°S, 140.3100°E"
  },
  {
    id_zona: "ZN003",
    nama_zona: "Taman Nasional Wasur",
    tipe_zona: "National Park",
    luas_zona: 413810,
    deskripsi: "Taman nasional dengan savana, burung khas Papua, dan satwa langka",
    koordinat_pusat: "-8.3000°S, 140.7000°E"
  },
  {
    id_zona: "ZN004",
    nama_zona: "Area Perbatasan Sota",
    tipe_zona: "Border Area",
    luas_zona: 100,
    deskripsi: "Kawasan perbatasan dengan Papua Nugini, lokasi Tugu 0 KM",
    koordinat_pusat: "-8.8500°S, 140.6000°E"
  },
  {
    id_zona: "ZN005",
    nama_zona: "Area Wisata Alam",
    tipe_zona: "Natural Wonder",
    luas_zona: 500,
    deskripsi: "Kawasan wisata alam dengan Musamus Salor dan Pulau Habe",
    koordinat_pusat: "-8.4000°S, 140.3500°E"
  }
];

export const destinasis: Destinasi[] = [
  {
    id_destinasi: "DST001",
    nama_destinasi: "Monumen Kapsul Waktu",
    kategori: "Tourist Attraction",
    deskripsi: "Ikon terkenal Merauke yang dibangun sebagai simbol Indonesia masa depan. Tempat ini bagus untuk foto malam hari karena lampunya keren dan lokasinya di tengah kota.",
    lokasi_koordinat: "-8.4833°S, 140.4167°E",
    luas_area: 5,
    aksesibilitas: "Jalan raya, mudah diakses",
    foto: "kapsul-waktu"
  },
  {
    id_destinasi: "DST002",
    nama_destinasi: "LIBRA (Lingkaran Brawijaya)",
    kategori: "Park",
    deskripsi: "Tugu khas Merauke yang jadi pusat kota dan tempat nongkrong masyarakat. Biasanya ramai saat malam.",
    lokasi_koordinat: "-8.4850°S, 140.4150°E",
    luas_area: 10,
    aksesibilitas: "Pusat kota, mudah diakses",
    foto: "libra"
  },
  {
    id_destinasi: "DST003",
    nama_destinasi: "Tugu 0 KM Merauke - Sabang",
    kategori: "Tourist Attraction",
    deskripsi: "Tempat wisata sejarah dan simbol dari 'Sabang sampai Merauke'. Lokasinya dekat perbatasan Sota dan sering jadi tujuan wisata luar kota.",
    lokasi_koordinat: "-8.8500°S, 140.6000°E",
    luas_area: 2,
    aksesibilitas: "Jalan perbatasan, perlu kendaraan",
    foto: "tugu-0km"
  },
  {
    id_destinasi: "DST004",
    nama_destinasi: "Taman Nasional Wasur",
    kategori: "National Park",
    deskripsi: "Dikenal sebagai 'Serengeti Papua'. Banyak savana, burung khas Papua, kanguru pohon, dan rawa alami. Cocok untuk pecinta alam.",
    lokasi_koordinat: "-8.3000°S, 140.7000°E",
    luas_area: 413810,
    aksesibilitas: "Jalur trekking, perlu pemandu",
    foto: "wasur"
  },
  {
    id_destinasi: "DST005",
    nama_destinasi: "Musamus Salor",
    kategori: "Natural Wonder",
    deskripsi: "Wisata unik berupa rumah semut raksasa alami khas Papua yang bentuknya seperti menara tanah.",
    lokasi_koordinat: "-8.2000°S, 140.5000°E",
    luas_area: 50,
    aksesibilitas: "Jalan desa, perlu kendaraan 4WD",
    foto: "musamus"
  },
  {
    id_destinasi: "DST006",
    nama_destinasi: "Pulau Habe",
    kategori: "Island",
    deskripsi: "Pulau cantik dengan suasana tenang dan pemandangan laut yang masih alami.",
    lokasi_koordinat: "-8.6000°S, 140.2000°E",
    luas_area: 100,
    aksesibilitas: "Akses perahu dari pelabuhan",
    foto: "pulau-habe"
  },
  {
    id_destinasi: "DST007",
    nama_destinasi: "Payum Beach",
    kategori: "Beach",
    deskripsi: "Pantai paling terkenal di Merauke. Pasirnya unik berwarna cokelat lembut dan cocok menikmati sunset.",
    lokasi_koordinat: "-8.5500°S, 140.3000°E",
    luas_area: 200,
    aksesibilitas: "Jalan pantai, mudah diakses",
    foto: "payum-beach"
  },
  {
    id_destinasi: "DST008",
    nama_destinasi: "Pantai Lampu 1 Merauke",
    kategori: "Beach",
    deskripsi: "Pantai favorit warga lokal untuk santai sore dan menikmati angin laut.",
    lokasi_koordinat: "-8.5200°S, 140.3200°E",
    luas_area: 150,
    aksesibilitas: "Jalan pantai, mudah diakses",
    foto: "pantai-lampu1"
  },
  {
    id_destinasi: "DST009",
    nama_destinasi: "The Lamp One Beach",
    kategori: "Water Park",
    deskripsi: "Area pantai dan wisata keluarga yang cukup ramai saat akhir pekan.",
    lokasi_koordinat: "-8.5300°S, 140.3100°E",
    luas_area: 100,
    aksesibilitas: "Jalan pantai, fasilitas lengkap",
    foto: "lamp-one-beach"
  },
  {
    id_destinasi: "DST010",
    nama_destinasi: "Wisata Pantai Nawaligh",
    kategori: "Beach",
    deskripsi: "Pantai yang masih tenang dan cocok untuk cari suasana alam.",
    lokasi_koordinat: "-8.4500°S, 140.2800°E",
    luas_area: 120,
    aksesibilitas: "Jalan pantai, suasana tenang",
    foto: "pantai-nawaligh"
  }
];

export const hotels: Hotel[] = [
  {
    id_hotel: "HTL001",
    nama_hotel: "Swiss-Belhotel Merauke",
    rating: 4.6,
    kategori: "Hotel",
    deskripsi: "Hotel paling terkenal dan nyaman di Merauke. Cocok untuk wisata maupun perjalanan kerja.",
    lokasi_koordinat: "-8.4800°S, 140.4100°E",
    harga_range: "Rp 800.000 - 1.500.000/malam",
    fasilitas: ["WiFi Gratis", "Kolam Renang", "Restoran", "Gym", "Meeting Room"],
    foto: "swiss-belhotel"
  },
  {
    id_hotel: "HTL002",
    nama_hotel: "Halogen Hotel Merauke",
    rating: 4.4,
    kategori: "Hotel",
    deskripsi: "Hotel modern dengan harga lebih terjangkau dan lokasi strategis.",
    lokasi_koordinat: "-8.4850°S, 140.4200°E",
    harga_range: "Rp 500.000 - 800.000/malam",
    fasilitas: ["WiFi Gratis", "AC", "Restoran", "Laundry", "Parkir"],
    foto: "halogen-hotel"
  },
  {
    id_hotel: "HTL003",
    nama_hotel: "Careinn Hotel Merauke",
    rating: 4.4,
    kategori: "Hotel",
    deskripsi: "Penginapan nyaman yang sering dipilih wisatawan karena fasilitasnya cukup lengkap.",
    lokasi_koordinat: "-8.4900°S, 140.4150°E",
    harga_range: "Rp 400.000 - 700.000/malam",
    fasilitas: ["WiFi Gratis", "AC", "TV", "Kamar Mandi Dalam", "Breakfast"],
    foto: "careinn-hotel"
  },
  {
    id_hotel: "HTL004",
    nama_hotel: "Grand Mandala Hotel",
    rating: 3.9,
    kategori: "Hotel",
    deskripsi: "Pilihan hotel budget untuk menginap hemat.",
    lokasi_koordinat: "-8.4950°S, 140.4050°E",
    harga_range: "Rp 200.000 - 400.000/malam",
    fasilitas: ["WiFi", "AC", "TV", "Kamar Mandi Dalam"],
    foto: "grand-mandala"
  }
];

export const restorans: Restoran[] = [
  {
    id_restoran: "RST001",
    nama_restoran: "Restoran Pinang Sirih",
    rating: 4.4,
    kategori: "Restaurant",
    deskripsi: "Salah satu restoran terkenal di Merauke dengan menu seafood dan masakan Indonesia.",
    lokasi_koordinat: "-8.4820°S, 140.4180°E",
    jam_buka: "10:00 - 22:00",
    speciality: ["Seafood", "Masakan Indonesia", "Ikan Bakar", "Kepiting"],
    foto: "pinang-sirih"
  },
  {
    id_restoran: "RST002",
    nama_restoran: "DLibra Resto & Cafe Merauke",
    rating: 4.5,
    kategori: "Restaurant",
    deskripsi: "Cafe modern yang cocok untuk nongkrong malam bersama teman.",
    lokasi_koordinat: "-8.4860°S, 140.4160°E",
    jam_buka: "16:00 - 24:00",
    speciality: ["Coffee", "Western Food", "Indonesian Food", "Dessert"],
    foto: "dlibra-resto"
  },
  {
    id_restoran: "RST003",
    nama_restoran: "Segeri Restaurant",
    rating: 4.3,
    kategori: "Restaurant",
    deskripsi: "Tempat makan keluarga dengan menu seafood dan makanan lokal Papua.",
    lokasi_koordinat: "-8.4880°S, 140.4140°E",
    jam_buka: "11:00 - 21:00",
    speciality: ["Seafood", "Makanan Papua", "Ikan Segar", "Sayur Kangkung"],
    foto: "segeri-restaurant"
  },
  {
    id_restoran: "RST004",
    nama_restoran: "Cafe Valentine",
    rating: 4.3,
    kategori: "Indonesian Restaurant",
    deskripsi: "Cafe santai dengan banyak pilihan makanan dan minuman.",
    lokasi_koordinat: "-8.4840°S, 140.4120°E",
    jam_buka: "08:00 - 23:00",
    speciality: ["Indonesian Food", "Coffee", "Juice", "Snacks"],
    foto: "cafe-valentine"
  }
];

export const aktivitass: Aktivitas[] = [
  {
    id_aktivitas: "AKT001",
    nama_aktivitas: "Bird Watching",
    deskripsi: "Pengamatan burung cenderawasih dan spesies endemik Papua lainnya",
    durasi_estimasi_jam: 3,
    kategori: "Wildlife Watching"
  },
  {
    id_aktivitas: "AKT002",
    nama_aktivitas: "Trekking Berpemandu",
    deskripsi: "Trekking melalui hutan dengan pemandu lokal berpengalaman",
    durasi_estimasi_jam: 4,
    kategori: "Adventure"
  },
  {
    id_aktivitas: "AKT003",
    nama_aktivitas: "Camping",
    deskripsi: "Berkemah di area yang telah ditentukan dengan fasilitas dasar",
    durasi_estimasi_jam: 24,
    kategori: "Adventure"
  },
  {
    id_aktivitas: "AKT004",
    nama_aktivitas: "Memancing Tradisional",
    deskripsi: "Belajar teknik memancing tradisional bersama masyarakat lokal",
    durasi_estimasi_jam: 3,
    kategori: "Cultural"
  },
  {
    id_aktivitas: "AKT005",
    nama_aktivitas: "Kunjungan Budaya",
    deskripsi: "Mengunjungi desa tradisional suku Marind dan belajar budaya lokal",
    durasi_estimasi_jam: 4,
    kategori: "Cultural"
  },
  {
    id_aktivitas: "AKT006",
    nama_aktivitas: "Belanja Kerajinan",
    deskripsi: "Membeli kerajinan tangan khas Papua dari pengrajin lokal",
    durasi_estimasi_jam: 2,
    kategori: "Cultural"
  },
  {
    id_aktivitas: "AKT007",
    nama_aktivitas: "Fotografi Alam",
    deskripsi: "Sesi fotografi alam dengan panduan spot terbaik",
    durasi_estimasi_jam: 4,
    kategori: "Photography"
  },
  {
    id_aktivitas: "AKT008",
    nama_aktivitas: "Wildlife Spotting",
    deskripsi: "Pengamatan kanguru pohon, wallaby, kasuari, dan rusa",
    durasi_estimasi_jam: 5,
    kategori: "Wildlife Watching"
  }
];

export const destinasiAktivitass: DestinasiAktivitas[] = [
  {
    id_destinasi_aktivitas: "DA001",
    id_destinasi: "DST001",
    id_aktivitas: "AKT001",
    keterangan: "Spot terbaik untuk burung cenderawasih di area hutan mangrove"
  },
  {
    id_destinasi_aktivitas: "DA002",
    id_destinasi: "DST001",
    id_aktivitas: "AKT007",
    keterangan: "Fotografi burung dan ekosistem mangrove"
  },
  {
    id_destinasi_aktivitas: "DA003",
    id_destinasi: "DST002",
    id_aktivitas: "AKT002",
    keterangan: "Trekking melalui jalur hutan mangrove dengan pemandu lokal"
  },
  {
    id_destinasi_aktivitas: "DA004",
    id_destinasi: "DST002",
    id_aktivitas: "AKT008",
    keterangan: "Observasi kasuari dan satwa liar lainnya"
  },
  {
    id_destinasi_aktivitas: "DA005",
    id_destinasi: "DST003",
    id_aktivitas: "AKT008",
    keterangan: "Pengamatan kanguru pohon di habitat alaminya"
  },
  {
    id_destinasi_aktivitas: "DA006",
    id_destinasi: "DST004",
    id_aktivitas: "AKT003",
    keterangan: "Camping di tepi danau dengan pemandangan indah"
  },
  {
    id_destinasi_aktivitas: "DA007",
    id_destinasi: "DST004",
    id_aktivitas: "AKT004",
    keterangan: "Memancing tradisional dengan pemandu lokal"
  },
  {
    id_destinasi_aktivitas: "DA008",
    id_destinasi: "DST005",
    id_aktivitas: "AKT005",
    keterangan: "Kunjungan ke desa suku Marind"
  },
  {
    id_destinasi_aktivitas: "DA009",
    id_destinasi: "DST005",
    id_aktivitas: "AKT006",
    keterangan: "Belanja kerajinan tangan khas Papua"
  }
];

// Wildlife Data
export const wildlife = [
  {
    nama: "Cenderawasih",
    nama_ilmiah: "Paradisaeidae",
    status: "Dilindungi",
    habitat: "Hutan Hujan Tropis & Mangrove",
    deskripsi: "Burung endemik Papua dengan bulu yang indah dan tarian kawin yang unik",
    foto: "bird-paradise"
  },
  {
    nama: "Kasuari",
    nama_ilmiah: "Casuarius",
    status: "Dilindungi",
    habitat: "Hutan Hujan Tropis",
    deskripsi: "Burung besar yang tidak bisa terbang, memiliki peran penting dalam penyebaran biji",
    foto: "cassowary"
  },
  {
    nama: "Kanguru Pohon",
    nama_ilmiah: "Dendrolagus",
    status: "Dilindungi",
    habitat: "Hutan Hujan Tropis",
    deskripsi: "Marsupial arboreal yang hidup di pepohonan hutan Papua",
    foto: "tree-kangaroo-wildlife"
  },
  {
    nama: "Rusa Timor",
    nama_ilmiah: "Rusa timorensis",
    status: "Dilindungi",
    habitat: "Savana",
    deskripsi: "Rusa yang beradaptasi dengan habitat savana Papua",
    foto: "deer"
  },
  {
    nama: "Wallaby",
    nama_ilmiah: "Macropodidae",
    status: "Dilindungi",
    habitat: "Savana & Padang Rumput",
    deskripsi: "Marsupial kecil yang aktif di pagi dan sore hari",
    foto: "wallaby"
  }
];

// Articles/Blog content
export const articles = [
  {
    id: "ART001",
    judul: "Keanekaragaman Hayati Taman Nasional Wasur",
    kategori: "Konservasi",
    tanggal: "2026-02-15",
    penulis: "Tim Konservasi Wasur",
    ringkasan: "Eksplorasi keanekaragaman hayati unik di Wasur, dari savana hingga hutan mangrove",
    konten: "Taman Nasional Wasur merupakan salah satu kawasan konservasi terpenting di Papua...",
    foto: "conservation-1"
  },
  {
    id: "ART002",
    judul: "Budaya Suku Marind: Harmoni dengan Alam",
    kategori: "Budaya",
    tanggal: "2026-02-20",
    penulis: "Antropolog Budaya Papua",
    ringkasan: "Mengenal lebih dekat kehidupan dan kearifan lokal suku Marind",
    konten: "Suku Marind telah hidup harmonis dengan alam Wasur selama berabad-abad...",
    foto: "marind-culture"
  },
  {
    id: "ART003",
    judul: "Panduan Ekowisata Bertanggung Jawab",
    kategori: "Panduan",
    tanggal: "2026-02-25",
    penulis: "Ranger Taman Nasional",
    ringkasan: "Tips dan etika untuk wisata yang ramah lingkungan di Wasur",
    konten: "Sebagai pengunjung, kita memiliki tanggung jawab untuk menjaga kelestarian...",
    foto: "ecotourism-guide"
  }
];

// Visitor info
export const visitorInfo = {
  jamOperasional: {
    senin_jumat: "08:00 - 17:00",
    sabtu_minggu: "07:00 - 18:00",
    libur_nasional: "Tutup"
  },
  tarif: {
    domestik: {
      dewasa: 25000,
      anak: 15000,
      mahasiswa: 15000
    },
    internasional: {
      dewasa: 150000,
      anak: 75000
    },
    kamera: {
      profesional: 100000,
      video: 200000
    }
  },
  regulasi: [
    "Dilarang memberi makan satwa liar",
    "Dilarang membuang sampah sembarangan",
    "Wajib menggunakan pemandu resmi untuk trekking",
    "Tidak boleh membawa hewan peliharaan",
    "Dilarang memetik bunga atau merusak tumbuhan",
    "Wajib menjaga jarak aman dari satwa liar (min. 10 meter)",
    "Tidak boleh membuat api unggun di luar area yang ditentukan"
  ],
  aksesibilitas: [
    "Jalur wheelchair tersedia di area visitor center",
    "Boardwalk mangrove accessible untuk kursi roda",
    "Toilet ramah disabilitas di pos utama",
    "Pemandu tersedia dalam bahasa isyarat (booking 3 hari sebelumnya)"
  ],
  tipsKeselamatan: [
    "Gunakan sepatu trekking yang nyaman",
    "Bawa air minum minimal 2 liter per orang",
    "Gunakan sunscreen dan topi",
    "Bawa obat-obatan pribadi",
    "Jangan berjalan sendirian di hutan",
    "Selalu ikuti instruksi pemandu",
    "Periksa cuaca sebelum berangkat"
  ]
};

// Reviews/Testimonials
export const testimonials = [
  {
    id: "TES001",
    nama: "Budi Santoso",
    negara: "Indonesia",
    rating: 5,
    tanggal: "2026-02-10",
    komentar: "Pengalaman luar biasa! Melihat cenderawasih secara langsung adalah impian yang terwujud. Pemandu sangat berpengetahuan tentang flora dan fauna.",
    foto_profil: "user-1"
  },
  {
    id: "TES002",
    nama: "Sarah Johnson",
    negara: "Australia",
    rating: 5,
    tanggal: "2026-02-08",
    komentar: "Amazing wildlife experience! The tree kangaroos are absolutely adorable. The local guides were fantastic and very knowledgeable.",
    foto_profil: "user-2"
  },
  {
    id: "TES003",
    nama: "Yuki Tanaka",
    negara: "Japan",
    rating: 4,
    tanggal: "2026-02-05",
    komentar: "Beautiful savanna landscape and rich cultural experience with Marind tribe. Well organized tour.",
    foto_profil: "user-3"
  }
];

// Weather mock data
export const currentWeather = {
  suhu: 28,
  kondisi: "Cerah Berawan",
  kelembaban: 75,
  angin: "10 km/h",
  curahHujan: "20%",
  visibilitas: "Baik"
};

// Trail conditions
export const trailConditions = [
  {
    nama_jalur: "Jalur Mangrove Boardwalk",
    kondisi: "Baik",
    status: "Buka",
    catatan: "Aman untuk dilalui"
  },
  {
    nama_jalur: "Jalur Trekking Hutan Hujan",
    kondisi: "Licin",
    status: "Buka dengan Peringatan",
    catatan: "Hujan kemarin, gunakan sepatu anti-slip"
  },
  {
    nama_jalur: "Jalur Savana",
    kondisi: "Baik",
    status: "Buka",
    catatan: "Cuaca cerah, bawa topi dan air cukup"
  },
  {
    nama_jalur: "Jalur Danau Rombebai",
    kondisi: "Baik",
    status: "Buka",
    catatan: "Akses perahu tersedia"
  }
];

// Mangrove images data
export const mangroveImages = [
  {
    id: "MNG001",
    src: "/images/mangrove/original/mangrove-aerial-bridge.jpg",
    alt: "Hutan Mangrove Merauke dengan Jembatan Kayu",
    caption: "Pemandangan aerial hutan mangrove Merauke dengan jembatan kayu yang menawan, menunjukkan keindahan ekosistem pesisir Papua",
    priority: true
  },
  {
    id: "MNG002", 
    src: "/images/mangrove/original/mangrove-boardwalk.jpg",
    alt: "Jembatan Kayu di Hutan Mangrove",
    caption: "Jembatan kayu (boardwalk) yang membelah hutan mangrove, memberikan akses aman untuk menjelajahi ekosistem unik ini"
  },
  {
    id: "MNG003",
    src: "/images/mangrove/original/mangrove-canopy.jpg", 
    alt: "Kanopi Hutan Mangrove",
    caption: "Kanopi hijau hutan mangrove yang lebat, habitat penting bagi berbagai spesies burung dan satwa liar Papua"
  }
];

// Translation data
export const translations = {
  id: {
    home: "Beranda",
    biodiversity: "Keanekaragaman Hayati",
    ecotourism: "Ekowisata",
    zones: "Zona Kawasan",
    wasurInfo: "Taman Nasional Wasur",
    accommodation: "Hotel & Restoran",
    gallery: "Galeri",
    blog: "Blog",
    info: "Informasi",
    planVisit: "Rencanakan Kunjungan",
    exploreNature: "Jelajahi Alam Papua",
    uniqueEcosystems: "Ekosistem Unik",
    iconicWildlife: "Satwa Ikonik",
    culturalExperience: "Pengalaman Budaya",
    readMore: "Baca Selengkapnya",
    bookNow: "Pesan Sekarang",
    learnMore: "Pelajari Lebih Lanjut",
    viewAll: "Lihat Semua",
    search: "Cari",
    filter: "Filter",
    language: "Bahasa",
    systemTitle: "Sistem Informasi Keanekaragaman Hayati dan Daya Tarik Ekowisata",
    subtitle: "Taman Nasional Wasur Papua"
  },
  en: {
    home: "Home",
    biodiversity: "Biodiversity",
    ecotourism: "Ecotourism",
    zones: "Zone Areas",
    wasurInfo: "Wasur National Park",
    accommodation: "Hotels & Restaurants",
    gallery: "Gallery",
    blog: "Blog",
    info: "Information",
    planVisit: "Plan Your Visit",
    exploreNature: "Explore Papua's Nature",
    uniqueEcosystems: "Unique Ecosystems",
    iconicWildlife: "Iconic Wildlife",
    culturalExperience: "Cultural Experience",
    readMore: "Read More",
    bookNow: "Book Now",
    learnMore: "Learn More",
    viewAll: "View All",
    search: "Search",
    filter: "Filter",
    language: "Language",
    systemTitle: "Biodiversity and Ecotourism Information System",
    subtitle: "Wasur National Park Papua"
  }
};
