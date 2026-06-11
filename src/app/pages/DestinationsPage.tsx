import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { MapPin, Star, Clock, Camera, Users } from 'lucide-react';
import { destinasis } from '../data/mockData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router';

export function DestinationsPage() {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Filter hanya 6 destinasi utama
  const topDestinations = destinasis.slice(0, 6);
  
  const filteredDestinations = selectedCategory === 'all' 
    ? topDestinations 
    : topDestinations.filter(d => d.kategori === selectedCategory);

  const categories = [
    { id: 'all', label: language === 'id' ? 'Semua' : 'All' },
    { id: 'Tourist Attraction', label: language === 'id' ? 'Objek Wisata' : 'Tourist Attraction' },
    { id: 'Park', label: language === 'id' ? 'Taman' : 'Park' },
    { id: 'National Park', label: language === 'id' ? 'Taman Nasional' : 'National Park' },
    { id: 'Natural Wonder', label: language === 'id' ? 'Keajaiban Alam' : 'Natural Wonder' },
    { id: 'Island', label: language === 'id' ? 'Pulau' : 'Island' },
  ];

  const destinationImages: { [key: string]: string } = {
    'DST001': '/images/destinations-monument.jpg',
    'DST002': '/images/destinations-park.jpg',
    'DST003': '/images/destinations-border.jpg',
    'DST004': '/images/destinations-national-park.jpg',
    'DST005': '/images/destinations-culture.jpg',
    'DST006': '/images/destinations-island.jpg',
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

  const getStatus = () => {
    return language === 'id' ? 'Buka' : 'Open';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-emerald-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {language === 'id' ? 'Destinasi Wisata Terbaik di Merauke' : 'Best Tourist Destinations in Merauke'}
          </h1>
          <p className="text-xl max-w-3xl">
            {language === 'id'
              ? 'Jelajahi 6 destinasi wisata terpopuler dan terbaik di Merauke yang wajib dikunjungi'
              : 'Explore the 6 most popular and best tourist destinations in Merauke that you must visit'}
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
              {categories.map((category) => (
                <TabsTrigger key={category.id} value={category.id} className="text-xs">
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredDestinations.map((destination, index) => (
              <Card key={destination.id_destinasi} className="overflow-hidden hover:shadow-xl transition-all">
                <div className="md:flex">
                  <div className="md:w-2/5 relative h-64 md:h-auto">
                    <ImageWithFallback
                      src={destinationImages[destination.id_destinasi]}
                      alt={destination.nama_destinasi}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-4 left-4 bg-emerald-600">
                      {destination.kategori}
                    </Badge>
                    <Badge className="absolute top-4 right-4 bg-green-600">
                      {getStatus()}
                    </Badge>
                  </div>

                  <div className="md:w-3/5">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-xl mb-2">
                            {index + 1}. {destination.nama_destinasi}
                          </CardTitle>
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex">{renderStars(getRating(destination.id_destinasi))}</div>
                            <span className="text-sm font-medium">{getRating(destination.id_destinasi)}</span>
                            <span className="text-xs text-gray-500">•</span>
                            <span className="text-xs text-gray-500">{destination.kategori}</span>
                            <span className="text-xs text-gray-500">•</span>
                            <span className="text-xs text-green-600 font-medium">{getStatus()}</span>
                          </div>
                        </div>
                      </div>
                      <CardDescription className="text-sm leading-relaxed">
                        {destination.deskripsi}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2 text-emerald-600" />
                        <span className="font-medium">
                          {language === 'id' ? 'Akses: ' : 'Access: '}
                        </span>
                        <span>{destination.aksesibilitas}</span>
                      </div>

                      <div className="flex items-center text-sm text-gray-600">
                        <Users className="h-4 w-4 mr-2 text-emerald-600" />
                        <span className="font-medium">
                          {language === 'id' ? 'Cocok untuk: ' : 'Suitable for: '}
                        </span>
                        <span>
                          {destination.kategori === 'Tourist Attraction' 
                            ? (language === 'id' ? 'Keluarga, Foto' : 'Family, Photography')
                            : destination.kategori === 'Park'
                            ? (language === 'id' ? 'Santai, Nongkrong' : 'Relaxation, Hangout')
                            : destination.kategori === 'National Park'
                            ? (language === 'id' ? 'Pecinta Alam' : 'Nature Lovers')
                            : (language === 'id' ? 'Petualangan' : 'Adventure')
                          }
                        </span>
                      </div>

                      <div className="flex gap-2 pt-2">
                        <Button size="sm" variant="outline" className="flex items-center gap-1">
                          <Camera className="h-3 w-3" />
                          {language === 'id' ? 'Galeri' : 'Gallery'}
                        </Button>
                        <Link to="/info">
                          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                            {language === 'id' ? 'Info Lengkap' : 'Full Info'}
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filteredDestinations.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                {language === 'id' 
                  ? 'Tidak ada destinasi dalam kategori ini' 
                  : 'No destinations in this category'}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="py-12 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">
              {language === 'id' ? 'Informasi Penting' : 'Important Information'}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Clock className="h-5 w-5 mr-2 text-emerald-600" />
                  {language === 'id' ? 'Waktu Terbaik' : 'Best Time'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  {language === 'id'
                    ? 'Pagi (06:00-09:00) dan sore (16:00-18:00) untuk cuaca yang nyaman'
                    : 'Morning (06:00-09:00) and afternoon (16:00-18:00) for comfortable weather'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <MapPin className="h-5 w-5 mr-2 text-emerald-600" />
                  {language === 'id' ? 'Transportasi' : 'Transportation'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  {language === 'id'
                    ? 'Rental mobil, ojek, atau tour guide tersedia dari pusat kota'
                    : 'Car rental, motorcycle taxi, or tour guide available from city center'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Camera className="h-5 w-5 mr-2 text-emerald-600" />
                  {language === 'id' ? 'Tips Foto' : 'Photo Tips'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  {language === 'id'
                    ? 'Monumen Kapsul Waktu dan LIBRA bagus untuk foto malam dengan pencahayaan'
                    : 'Time Capsule Monument and LIBRA are great for night photos with lighting'}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-emerald-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            {language === 'id' ? 'Siap Menjelajahi Merauke?' : 'Ready to Explore Merauke?'}
          </h2>
          <p className="text-lg mb-8">
            {language === 'id'
              ? 'Rencanakan perjalanan Anda sekarang dan nikmati keindahan destinasi wisata Merauke'
              : 'Plan your trip now and enjoy the beauty of Merauke tourist destinations'}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/accommodation">
              <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100">
                {language === 'id' ? 'Hotel & Restoran' : 'Hotels & Restaurants'}
              </Button>
            </Link>
            <Link to="/info">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-emerald-700">
                {language === 'id' ? 'Informasi Lengkap' : 'Complete Information'}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}