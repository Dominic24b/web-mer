import React, { useState } from 'react';
import { Clock, Users, MapPin, Star, Calendar, Camera } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { aktivitass, destinasiAktivitass, destinasis } from '../data/mockData';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function EcotourismPage() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'Wildlife Watching', 'Adventure', 'Cultural', 'Photography'];

  const filteredActivities = aktivitass.filter(activity => 
    selectedCategory === 'all' || activity.kategori === selectedCategory
  );

  const getDestinationForActivity = (activityId: string) => {
    const destinasiAktivitas = destinasiAktivitass.find(da => da.id_aktivitas === activityId);
    if (destinasiAktivitas) {
      return destinasis.find(dest => dest.id_destinasi === destinasiAktivitas.id_destinasi);
    }
    return null;
  };

  const popularPackages = [
    {
      name: "Paket Bird Watching Premium",
      duration: "3 Hari 2 Malam",
      price: "Rp 2.500.000",
      includes: ["Pemandu ahli burung", "Peralatan observasi", "Akomodasi", "Makan 3x"],
      rating: 4.9,
      image: "birdwatching-package"
    },
    {
      name: "Paket Budaya Marind",
      duration: "2 Hari 1 Malam",
      price: "Rp 1.800.000",
      includes: ["Kunjungan desa", "Workshop kerajinan", "Pertunjukan budaya", "Makan tradisional"],
      rating: 4.8,
      image: "cultural-package"
    },
    {
      name: "Paket Adventure Lengkap",
      duration: "4 Hari 3 Malam",
      price: "Rp 3.200.000",
      includes: ["Trekking guided", "Camping equipment", "Wildlife spotting", "Photography session"],
      rating: 4.7,
      image: "adventure-package"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Daya Tarik Ekowisata Wasur
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Nikmati pengalaman ekowisata berkelanjutan yang menghargai alam dan budaya lokal
            </p>
            <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100">
              Jelajahi Paket Wisata
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="destinations" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="destinations">Destinasi Wisata</TabsTrigger>
              <TabsTrigger value="activities">Aktivitas Ekowisata</TabsTrigger>
              <TabsTrigger value="packages">Paket Wisata</TabsTrigger>
              <TabsTrigger value="guidelines">Panduan Wisata</TabsTrigger>
            </TabsList>

            {/* Destinations Tab */}
            <TabsContent value="destinations" className="mt-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-4">Destinasi Wisata Terbaik di Merauke</h2>
                <p className="text-gray-600">
                  Jelajahi 6 destinasi wisata terpopuler dan terbaik di Merauke yang wajib dikunjungi
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {destinasis.slice(0, 6).map((destination, index) => {
                  const destinationImages: { [key: string]: string } = {
                    'DST001': '/images/ecotourism-monument.jpg',
                    'DST002': '/images/ecotourism-park.jpg',
                    'DST003': '/images/ecotourism-border.jpg',
                    'DST004': '/images/ecotourism-national-park.jpg',
                    'DST005': '/images/ecotourism-culture.jpg',
                    'DST006': '/images/ecotourism-island.jpg',
                  };

                  const getRating = (id: string): number => {
                    const ratings: { [key: string]: number } = {
                      'DST001': 4.4,
                      'DST002': 4.2,
                      'DST003': 4.7,
                      'DST004': 4.8,
                      'DST005': 4.3,
                      'DST006': 4.5,
                    };
                    return ratings[id] || 4.0;
                  };

                  const renderStars = (rating: number) => {
                    return Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(rating) 
                            ? 'fill-yellow-400 text-yellow-400' 
                            : 'text-gray-300'
                        }`}
                      />
                    ));
                  };

                  return (
                    <Card key={destination.id_destinasi} className="overflow-hidden hover:shadow-xl transition-all">
                      <div className="md:flex">
                        <div className="md:w-2/5 relative h-64 md:h-auto">
                          <div 
                            className="w-full h-full bg-cover bg-center"
                            style={{ backgroundImage: `url(${destinationImages[destination.id_destinasi]})` }}
                          />
                          <Badge className="absolute top-4 left-4 bg-emerald-600">
                            {destination.kategori}
                          </Badge>
                          <Badge className="absolute top-4 right-4 bg-green-600">
                            Buka
                          </Badge>
                        </div>

                        <div className="md:w-3/5">
                          <CardHeader>
                            <CardTitle className="text-xl mb-2">
                              {index + 1}. {destination.nama_destinasi}
                            </CardTitle>
                            <div className="flex items-center gap-2 mb-2">
                              <div className="flex">{renderStars(getRating(destination.id_destinasi))}</div>
                              <span className="text-sm font-medium">{getRating(destination.id_destinasi)}</span>
                              <span className="text-xs text-gray-500">•</span>
                              <span className="text-xs text-gray-500">{destination.kategori}</span>
                              <span className="text-xs text-gray-500">•</span>
                              <span className="text-xs text-green-600 font-medium">Buka</span>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed">
                              {destination.deskripsi}
                            </p>
                          </CardHeader>

                          <CardContent className="space-y-4">
                            <div className="flex items-center text-sm text-gray-600">
                              <MapPin className="h-4 w-4 mr-2 text-emerald-600" />
                              <span className="font-medium">Akses: </span>
                              <span>{destination.aksesibilitas}</span>
                            </div>

                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                Rute
                              </Button>
                              <Button size="sm" variant="outline" className="flex items-center gap-1">
                                <Camera className="h-3 w-3" />
                                Galeri
                              </Button>
                              <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                                Info Lengkap
                              </Button>
                            </div>
                          </CardContent>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>

              <div className="text-center mt-8">
                <a href="/destinations">
                  <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
                    Lihat Semua Destinasi
                    <MapPin className="ml-2 h-5 w-5" />
                  </Button>
                </a>
              </div>
            </TabsContent>

            {/* Activities Tab */}
            <TabsContent value="activities" className="mt-8">
              {/* Category Filter */}
              <div className="mb-8">
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                      className="whitespace-nowrap"
                    >
                      {category === 'all' ? 'Semua Kategori' : category}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Activities Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredActivities.map((activity) => {
                  const destination = getDestinationForActivity(activity.id_aktivitas);
                  const destinasiAktivitas = destinasiAktivitass.find(da => da.id_aktivitas === activity.id_aktivitas);
                  
                  return (
                    <Card key={activity.id_aktivitas} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="aspect-video bg-gradient-to-br from-blue-100 to-emerald-200 flex items-center justify-center">
                        <Camera className="h-12 w-12 text-blue-600" />
                      </div>
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <CardTitle className="text-lg">{activity.nama_aktivitas}</CardTitle>
                          <Badge variant="secondary">{activity.kategori}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center text-sm text-gray-600">
                            <Clock className="h-4 w-4 mr-2" />
                            {activity.durasi_estimasi_jam} jam
                          </div>
                          {destination && (
                            <div className="flex items-center text-sm text-gray-600">
                              <MapPin className="h-4 w-4 mr-2" />
                              {destination.nama_destinasi}
                            </div>
                          )}
                          <p className="text-sm text-gray-700">{activity.deskripsi}</p>
                          {destinasiAktivitas && (
                            <p className="text-xs text-blue-600 bg-blue-50 p-2 rounded">
                              {destinasiAktivitas.keterangan}
                            </p>
                          )}
                          <Button variant="outline" size="sm" className="w-full">
                            Lihat Detail & Booking
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>

            {/* Packages Tab */}
            <TabsContent value="packages" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {popularPackages.map((pkg, index) => (
                  <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-video bg-gradient-to-br from-emerald-100 to-blue-200 flex items-center justify-center">
                      <Camera className="h-12 w-12 text-emerald-600" />
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg">{pkg.name}</CardTitle>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-600">
                          <Calendar className="h-4 w-4 mr-1" />
                          {pkg.duration}
                        </div>
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-400 mr-1" />
                          <span className="text-sm">{pkg.rating}</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="text-2xl font-bold text-emerald-600">{pkg.price}</div>
                        <div>
                          <h4 className="font-semibold text-sm mb-2">Termasuk:</h4>
                          <ul className="text-sm text-gray-600 space-y-1">
                            {pkg.includes.map((item, idx) => (
                              <li key={idx} className="flex items-center">
                                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2"></div>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                          Pesan Paket
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Guidelines Tab */}
            <TabsContent value="guidelines" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-emerald-600">Prinsip Ekowisata</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-sm">
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span>Meminimalkan dampak negatif terhadap lingkungan dan budaya lokal</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span>Memberikan manfaat ekonomi langsung untuk konservasi</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span>Meningkatkan kesadaran dan apresiasi terhadap alam</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span>Melibatkan dan memberdayakan masyarakat lokal</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-blue-600">Etika Wisatawan</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-sm">
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span>Hormati satwa liar dengan menjaga jarak aman</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span>Tidak meninggalkan jejak - bawa pulang sampah Anda</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span>Ikuti instruksi pemandu dan aturan taman nasional</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span>Dukung produk dan jasa lokal</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-orange-600">Persiapan Kunjungan</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-sm">
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span>Periksa kondisi cuaca dan musim terbaik</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span>Siapkan peralatan sesuai aktivitas yang dipilih</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span>Booking pemandu lokal minimal 3 hari sebelumnya</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span>Bawa obat-obatan pribadi dan P3K</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-purple-600">Kontribusi Konservasi</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-sm">
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span>50% dari biaya masuk dialokasikan untuk konservasi</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span>Pemandu lokal mendapat pelatihan konservasi</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span>Program monitoring satwa melibatkan wisatawan</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span>Edukasi konservasi terintegrasi dalam setiap aktivitas</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}