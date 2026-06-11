import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  TreePine, 
  MapPin, 
  Droplets, 
  Mountain,
  Bird,
  Camera,
  Waves
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function WasurInfoPage() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-emerald-600 to-emerald-800 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <TreePine className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {language === 'id' ? 'Taman Nasional Wasur' : 'Wasur National Park'}
            </h1>
            <p className="text-xl md:text-2xl text-emerald-100 mb-6">
              {language === 'id' 
                ? 'Serengeti Papua - Keanekaragaman Ekosistem Tropis' 
                : 'Papua\'s Serengeti - Tropical Ecosystem Diversity'}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Ecosystem Types */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-emerald-800 mb-8 text-center">
            {language === 'id' ? '3 Tipe Ekosistem Utama' : '3 Main Ecosystem Types'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="border-emerald-200 hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-48">
                <ImageWithFallback
                  src="/images/wasur-savanna.jpg"
                  alt="Savana Wasur"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <Mountain className="h-6 w-6 mb-2" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-emerald-800">
                  <Mountain className="h-6 w-6" />
                  <span>{language === 'id' ? 'Hutan Sabana' : 'Savanna Forest'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  {language === 'id' 
                    ? 'Padang rumput luas khas tropis yang membentang di sebagian besar kawasan taman nasional'
                    : 'Vast tropical grasslands that stretch across most of the national park area'}
                </p>
              </CardContent>
            </Card>

            <Card className="border-blue-200 hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-48">
                <ImageWithFallback
                  src="/images/wasur-swamp.jpg"
                  alt="Rawa Wasur"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <Droplets className="h-6 w-6 mb-2" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-blue-800">
                  <Droplets className="h-6 w-6" />
                  <span>{language === 'id' ? 'Hutan Rawa' : 'Swamp Forest'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  {language === 'id' 
                    ? 'Lahan basah air tawar yang menjadi habitat penting bagi berbagai spesies burung air'
                    : 'Freshwater wetlands that serve as important habitat for various waterbird species'}
                </p>
              </CardContent>
            </Card>

            <Card className="border-teal-200 hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-48">
                <ImageWithFallback
                  src="/images/wasur-mangrove.jpg"
                  alt="Mangrove Wasur"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <Waves className="h-6 w-6 mb-2" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-teal-800">
                  <Waves className="h-6 w-6" />
                  <span>{language === 'id' ? 'Hutan Mangrove' : 'Mangrove Forest'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  {language === 'id' 
                    ? 'Hutan bakau di kawasan pesisir yang berperan penting dalam ekosistem pantai'
                    : 'Coastal mangrove forests that play an important role in coastal ecosystems'}
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-emerald-200 bg-emerald-50">
            <CardContent className="p-6">
              <p className="text-gray-700 text-center">
                <strong>{language === 'id' ? 'Vegetasi Dominan:' : 'Dominant Vegetation:'}</strong>{' '}
                {language === 'id' 
                  ? 'Jenis mangrove, Terminalia, dan Melaleuca (kayu putih)'
                  : 'Mangrove species, Terminalia, and Melaleuca (tea tree)'}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tourist Destinations */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-emerald-800 mb-8 text-center">
            {language === 'id' ? 'Destinasi Wisata di Dalam TN Wasur' : 'Tourist Destinations in Wasur National Park'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <Card className="border-blue-200 overflow-hidden">
              <div className="relative h-48">
                <ImageWithFallback
                  src="/images/rawa-biru-lake.jpg"
                  alt="Danau Rawa Biru"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <Droplets className="h-6 w-6 mb-2" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-blue-800">
                  <Droplets className="h-6 w-6" />
                  <span>{language === 'id' ? 'Danau Rawa Biru' : 'Rawa Biru Lake'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-2">
                  {language === 'id' 
                    ? 'Danau alami air biru jernih yang menjadi habitat ribuan burung air. Ini adalah ikon wisata utama TN Wasur.'
                    : 'Natural lake with crystal clear blue water that serves as habitat for thousands of waterbirds. This is the main tourist icon of Wasur National Park.'}
                </p>
                <Badge className="bg-blue-100 text-blue-800">
                  {language === 'id' ? 'Ikon Utama' : 'Main Icon'}
                </Badge>
              </CardContent>
            </Card>

            <Card className="border-emerald-200 overflow-hidden">
              <div className="relative h-48">
                <ImageWithFallback
                  src="/images/wasur-savanna-wildlife.jpg"
                  alt="Savana Wasur"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <Mountain className="h-6 w-6 mb-2" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-emerald-800">
                  <Mountain className="h-6 w-6" />
                  <span>{language === 'id' ? 'Savana Wasur' : 'Wasur Savanna'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-2">
                  {language === 'id' 
                    ? 'Padang rumput luas yang membentang, cocok untuk safari dan fotografi alam.'
                    : 'Vast stretching grasslands, perfect for safari and nature photography.'}
                </p>
                <Badge className="bg-emerald-100 text-emerald-800">
                  {language === 'id' ? 'Safari & Fotografi' : 'Safari & Photography'}
                </Badge>
              </CardContent>
            </Card>

            <Card className="border-orange-200 overflow-hidden">
              <div className="relative h-48">
                <ImageWithFallback
                  src="/images/wasur-campground.jpg"
                  alt="Bumi Perkemahan Wasur"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <TreePine className="h-6 w-6 mb-2" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-orange-800">
                  <TreePine className="h-6 w-6" />
                  <span>{language === 'id' ? 'Bumi Perkemahan TN Wasur' : 'Wasur National Park Campground'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-2">
                  {language === 'id' 
                    ? 'Area berkemah di Jalan Trans Papua KM 26.'
                    : 'Camping area at Trans Papua Road KM 26.'}
                </p>
                <Badge className="bg-orange-100 text-orange-800">
                  {language === 'id' ? 'Camping' : 'Camping'}
                </Badge>
              </CardContent>
            </Card>

            <Card className="border-cyan-200 overflow-hidden">
              <div className="relative h-48">
                <ImageWithFallback
                  src="/images/biras-pool.jpg"
                  alt="Kolam Biras"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <Droplets className="h-6 w-6 mb-2" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-cyan-800">
                  <Droplets className="h-6 w-6" />
                  <span>{language === 'id' ? 'Kolam Biras' : 'Biras Pool'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-2">
                  {language === 'id' 
                    ? 'Spot pemandian alami yang menyegarkan.'
                    : 'Refreshing natural bathing spot.'}
                </p>
                <Badge className="bg-cyan-100 text-cyan-800">
                  {language === 'id' ? 'Pemandian Alam' : 'Natural Bath'}
                </Badge>
              </CardContent>
            </Card>

            <Card className="border-teal-200 overflow-hidden">
              <div className="relative h-48">
                <ImageWithFallback
                  src="/images/ndalir-beach.jpg"
                  alt="Pantai Ndalir"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <Waves className="h-6 w-6 mb-2" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-teal-800">
                  <Waves className="h-6 w-6" />
                  <span>{language === 'id' ? 'Pantai Ndalir & Rawa Dogamit' : 'Ndalir Beach & Dogamit Swamp'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-2">
                  {language === 'id' 
                    ? 'Destinasi ekowisata yang dikelola melalui kemitraan konservasi.'
                    : 'Ecotourism destinations managed through conservation partnerships.'}
                </p>
                <Badge className="bg-teal-100 text-teal-800">
                  {language === 'id' ? 'Ekowisata' : 'Ecotourism'}
                </Badge>
              </CardContent>
            </Card>

            <Card className="border-amber-200 overflow-hidden">
              <div className="relative h-48">
                <ImageWithFallback
                  src="/images/musamus-ant-house.jpg"
                  alt="Rumah Semut Musamus"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <Mountain className="h-6 w-6 mb-2" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-amber-800">
                  <Mountain className="h-6 w-6" />
                  <span>{language === 'id' ? 'Rumah Semut Musamus' : 'Musamus Ant Houses'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-2">
                  {language === 'id' 
                    ? 'Gundukan tanah sarang semut/rayap raksasa yang menjadi daya tarik khas.'
                    : 'Giant ant/termite nest mounds that serve as unique attractions.'}
                </p>
                <Badge className="bg-amber-100 text-amber-800">
                  {language === 'id' ? 'Daya Tarik Khas' : 'Unique Attraction'}
                </Badge>
              </CardContent>
            </Card>

            <Card className="border-purple-200 overflow-hidden">
              <div className="relative h-48">
                <ImageWithFallback
                  src="/images/savana-youram.jpg"
                  alt="Savana Youram"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <Mountain className="h-6 w-6 mb-2" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-purple-800">
                  <Mountain className="h-6 w-6" />
                  <span>{language === 'id' ? 'Savana Youram' : 'Youram Savanna'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-2">
                  {language === 'id' 
                    ? 'Hamparan savana luas dengan pemandangan spektakuler dan keanekaragaman hayati yang unik di kawasan Youram.'
                    : 'Vast savanna expanse with spectacular views and unique biodiversity in the Youram area.'}
                </p>
                <Badge className="bg-purple-100 text-purple-800">
                  {language === 'id' ? 'Pemandangan Spektakuler' : 'Spectacular Views'}
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>   
     {/* Fauna Diversity */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-emerald-800 mb-8 text-center">
            {language === 'id' ? 'Keanekaragaman Fauna (Satwa)' : 'Fauna Diversity (Wildlife)'}
          </h2>
          
          <Card className="border-emerald-200 bg-emerald-50 mb-6">
            <CardContent className="p-6">
              <p className="text-lg text-center text-emerald-800 font-semibold">
                {language === 'id' 
                  ? 'Taman Nasional Wasur adalah surga keanekaragaman hayati'
                  : 'Wasur National Park is a biodiversity paradise'}
              </p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-sky-200 overflow-hidden">
              <div className="relative h-48">
                <ImageWithFallback
                  src="/images/wasur-birds.jpg"
                  alt="Burung-burung Wasur"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <Bird className="h-6 w-6 mb-2" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-sky-800">
                  <Bird className="h-6 w-6" />
                  <span>{language === 'id' ? 'Burung' : 'Birds'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-sky-600">403</div>
                    <div className="text-sm text-gray-600">{language === 'id' ? 'Spesies Burung' : 'Bird Species'}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="text-center">
                      <div className="text-xl font-semibold text-sky-500">74</div>
                      <div className="text-xs text-gray-600">{language === 'id' ? 'Endemik' : 'Endemic'}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-semibold text-sky-500">114</div>
                      <div className="text-xs text-gray-600">{language === 'id' ? 'Migran' : 'Migrant'}</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-700 space-y-1">
                    <div>• {language === 'id' ? 'Kasuari selatan' : 'Southern cassowary'}</div>
                    <div>• {language === 'id' ? 'Merpati mahkota biru' : 'Blue-crowned pigeon'}</div>
                    <div>• {language === 'id' ? 'Burung beo Pesquet' : 'Pesquet\'s parrot'}</div>
                    <div>• {language === 'id' ? 'Burung air migran dari Australia' : 'Waterbirds migrant from Australia'}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200 overflow-hidden">
              <div className="relative h-48">
                <ImageWithFallback
                  src="/images/wasur-mammals.jpg"
                  alt="Mamalia Wasur"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <TreePine className="h-6 w-6 mb-2" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-orange-800">
                  <TreePine className="h-6 w-6" />
                  <span>{language === 'id' ? 'Mamalia' : 'Mammals'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600">80</div>
                    <div className="text-sm text-gray-600">{language === 'id' ? 'Jenis Mamalia' : 'Mammal Species'}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="text-center">
                      <div className="text-xl font-semibold text-orange-500">34</div>
                      <div className="text-xs text-gray-600">{language === 'id' ? 'Teridentifikasi' : 'Identified'}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-semibold text-orange-500">32</div>
                      <div className="text-xs text-gray-600">{language === 'id' ? 'Endemik Papua' : 'Papua Endemic'}</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-700 space-y-1">
                    <div>• {language === 'id' ? 'Walabi tangkas' : 'Agile wallaby'}</div>
                    <div>• {language === 'id' ? 'Bandikut' : 'Bandicoot'}</div>
                    <div>• {language === 'id' ? 'Rusa timor (Cervus timorensis)' : 'Timor deer (Cervus timorensis)'}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-green-200 overflow-hidden">
              <div className="relative h-48">
                <ImageWithFallback
                  src="/images/wasur-reptiles.jpg"
                  alt="Reptil Wasur"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <Camera className="h-6 w-6 mb-2" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-green-800">
                  <Camera className="h-6 w-6" />
                  <span>{language === 'id' ? 'Reptil & Lainnya' : 'Reptiles & Others'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-xs text-gray-700 space-y-2">
                    <div>
                      <strong>{language === 'id' ? 'Reptil:' : 'Reptiles:'}</strong>
                      <div className="ml-2 space-y-1">
                        <div>• {language === 'id' ? 'Buaya muara' : 'Saltwater crocodile'}</div>
                        <div>• {language === 'id' ? 'Ular sanca' : 'Python'}</div>
                        <div>• {language === 'id' ? 'Berbagai jenis kadal' : 'Various lizard species'}</div>
                      </div>
                    </div>
                    <div>
                      <strong>{language === 'id' ? 'Satwa Eksotik:' : 'Exotic Animals:'}</strong>
                      <div className="ml-2 space-y-1">
                        <div>• {language === 'id' ? 'Sapi liar' : 'Wild cattle'}</div>
                        <div>• {language === 'id' ? 'Rusa yang beradaptasi di alam' : 'Deer adapted to the wild'}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Flora Diversity */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-emerald-800 mb-8 text-center">
            {language === 'id' ? 'Keanekaragaman Flora (Tumbuhan)' : 'Flora Diversity (Plants)'}
          </h2>
          
          <Card className="border-emerald-200">
            <CardContent className="p-8">
              <p className="text-lg text-gray-700 leading-relaxed text-center">
                {language === 'id' 
                  ? 'Selain dominasi mangrove, Terminalia, dan Melaleuca, kawasan ini juga ditumbuhi berbagai jenis rumput sabana, tumbuhan air khas lahan basah, serta vegetasi hutan tropis dataran rendah.'
                  : 'Besides the dominance of mangrove, Terminalia, and Melaleuca, this area is also covered with various types of savanna grasses, wetland aquatic plants, and lowland tropical forest vegetation.'}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="border-emerald-200 bg-gradient-to-r from-emerald-50 to-blue-50">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-emerald-800 mb-4">
                {language === 'id' 
                  ? 'Jelajahi Keajaiban Alam Wasur' 
                  : 'Explore the Natural Wonders of Wasur'}
              </h3>
              <p className="text-gray-700 mb-6">
                {language === 'id'
                  ? 'Rasakan pengalaman tak terlupakan di surga keanekaragaman hayati Papua'
                  : 'Experience an unforgettable adventure in Papua\'s biodiversity paradise'}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Badge variant="outline" className="px-4 py-2">
                  {language === 'id' ? '3 Ekosistem Utama' : '3 Main Ecosystems'}
                </Badge>
                <Badge variant="outline" className="px-4 py-2">
                  {language === 'id' ? '403 Spesies Burung' : '403 Bird Species'}
                </Badge>
                <Badge variant="outline" className="px-4 py-2">
                  {language === 'id' ? '80 Jenis Mamalia' : '80 Mammal Species'}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}