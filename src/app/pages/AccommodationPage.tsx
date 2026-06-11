import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { hotels, restorans } from '../data/mockData';
import { MapPin, Star, Clock, Utensils, Bed, Wifi, Car } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function AccommodationPage() {
  const { language } = useLanguage();

  const hotelImages: { [key: string]: string } = {
    'HTL001': '/images/hotel-swiss-belhotel.jpg',
    'HTL002': '/images/hotel-halogen.jpg',
    'HTL003': '/images/hotel-careinn.jpg',
    'HTL004': '/images/hotel-grand-mandala.jpg',
  };

  const restaurantImages: { [key: string]: string } = {
    'RST001': '/images/restaurant-pinang-sirih.jpg',
    'RST002': '/images/restaurant-dlibra.jpg',
    'RST003': '/images/restaurant-segeri.jpg',
    'RST004': '/images/restaurant-valentine.jpg',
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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-emerald-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {language === 'id' ? 'Hotel & Restoran' : 'Hotels & Restaurants'}
          </h1>
          <p className="text-xl max-w-3xl">
            {language === 'id'
              ? 'Pilihan akomodasi dan tempat makan terbaik di Merauke untuk kenyamanan perjalanan Anda'
              : 'Best accommodation and dining options in Merauke for your comfortable journey'}
          </p>
        </div>
      </section>

      {/* Hotels Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <Bed className="h-8 w-8 text-emerald-600" />
            <h2 className="text-3xl font-bold">
              {language === 'id' ? 'Hotel & Penginapan' : 'Hotels & Accommodation'}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {hotels.map((hotel) => (
              <Card key={hotel.id_hotel} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="md:flex">
                  <div className="md:w-2/5 relative h-64 md:h-auto">
                    <ImageWithFallback
                      src={hotelImages[hotel.id_hotel]}
                      alt={hotel.nama_hotel}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-4 left-4 bg-emerald-600">
                      {hotel.kategori}
                    </Badge>
                  </div>

                  <div className="md:w-3/5">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-xl">{hotel.nama_hotel}</CardTitle>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex">{renderStars(hotel.rating)}</div>
                            <span className="text-sm font-medium">{hotel.rating}</span>
                          </div>
                        </div>
                      </div>
                      <CardDescription className="text-sm">{hotel.deskripsi}</CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="text-lg font-semibold text-emerald-600">
                        {hotel.harga_range}
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-2 text-sm">
                          {language === 'id' ? 'Fasilitas:' : 'Facilities:'}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {hotel.fasilitas.map((fasilitas, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {fasilitas}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{language === 'id' ? 'Pusat Kota Merauke' : 'Merauke City Center'}</span>
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Restaurants Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <Utensils className="h-8 w-8 text-emerald-600" />
            <h2 className="text-3xl font-bold">
              {language === 'id' ? 'Tempat Makan & Cafe' : 'Restaurants & Cafes'}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {restorans.map((restoran) => (
              <Card key={restoran.id_restoran} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="md:flex">
                  <div className="md:w-2/5 relative h-64 md:h-auto">
                    <ImageWithFallback
                      src={restaurantImages[restoran.id_restoran]}
                      alt={restoran.nama_restoran}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-4 left-4 bg-emerald-600">
                      {restoran.kategori}
                    </Badge>
                  </div>

                  <div className="md:w-3/5">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-xl">{restoran.nama_restoran}</CardTitle>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex">{renderStars(restoran.rating)}</div>
                            <span className="text-sm font-medium">{restoran.rating}</span>
                          </div>
                        </div>
                      </div>
                      <CardDescription className="text-sm">{restoran.deskripsi}</CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="h-4 w-4 mr-2" />
                        <span className="font-medium">
                          {language === 'id' ? 'Jam Buka: ' : 'Opening Hours: '}
                        </span>
                        <span>{restoran.jam_buka}</span>
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-2 text-sm">
                          {language === 'id' ? 'Spesialisasi:' : 'Specialties:'}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {restoran.speciality.map((specialty, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{language === 'id' ? 'Pusat Kota Merauke' : 'Merauke City Center'}</span>
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-12 bg-emerald-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 text-center">
            {language === 'id' ? 'Tips Akomodasi' : 'Accommodation Tips'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Bed className="h-5 w-5 mr-2 text-emerald-600" />
                  {language === 'id' ? 'Tips Hotel' : 'Hotel Tips'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    {language === 'id' 
                      ? 'Booking online lebih murah dan terjamin'
                      : 'Online booking is cheaper and guaranteed'}
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    {language === 'id'
                      ? 'Swiss-Belhotel untuk kenyamanan premium'
                      : 'Swiss-Belhotel for premium comfort'}
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    {language === 'id'
                      ? 'Hotel budget tersedia untuk backpacker'
                      : 'Budget hotels available for backpackers'}
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Utensils className="h-5 w-5 mr-2 text-emerald-600" />
                  {language === 'id' ? 'Tips Kuliner' : 'Dining Tips'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    {language === 'id'
                      ? 'Coba seafood segar khas Merauke'
                      : 'Try fresh seafood specialties of Merauke'}
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    {language === 'id'
                      ? 'DLibra Resto cocok untuk nongkrong malam'
                      : 'DLibra Resto perfect for evening hangout'}
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    {language === 'id'
                      ? 'Restoran buka sampai malam untuk wisatawan'
                      : 'Restaurants open late for tourists'}
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}