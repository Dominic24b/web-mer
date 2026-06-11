import { Link } from 'react-router';
import { ArrowRight, Leaf, Bird, Users, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { wildlife, destinasis, mangroveImages } from '../data/mockData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { MangroveImage } from '../components/MangroveImage';

export function HomePage() {
  const { t, language } = useLanguage();

  const ecosystems = [
    {
      title: language === 'id' ? 'Hutan Mangrove' : 'Mangrove Forest',
      description: language === 'id' 
        ? 'Ekosistem pesisir yang menjadi habitat burung air dan cenderawasih'
        : 'Coastal ecosystem home to waterbirds and birds of paradise',
      image: mangroveImages[0].src,
      icon: Leaf
    },
    {
      title: language === 'id' ? 'Hutan Hujan Tropis' : 'Tropical Rainforest',
      description: language === 'id'
        ? 'Hutan lebat dengan keanekaragaman hayati tinggi, habitat kasuari dan kanguru pohon'
        : 'Dense forest with high biodiversity, home to cassowaries and tree kangaroos',
      image: '/images/homepage-rainforest.jpg',
      icon: Bird
    },
    {
      title: language === 'id' ? 'Savana' : 'Savanna',
      description: language === 'id'
        ? 'Padang rumput luas yang menjadi habitat rusa, wallaby, dan berbagai spesies unik'
        : 'Vast grassland habitat for deer, wallabies, and various unique species',
      image: '/images/homepage-savanna.jpg',
      icon: MapPin
    },
    {
      title: language === 'id' ? 'Budaya Suku Marind' : 'Marind Culture',
      description: language === 'id'
        ? 'Pengalaman budaya autentik dengan masyarakat adat yang hidup harmonis dengan alam'
        : 'Authentic cultural experience with indigenous people living in harmony with nature',
      image: '/images/homepage-culture.jpg',
      icon: Users
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-teal-900/80 z-10"></div>
        <ImageWithFallback
          src="/images/homepage-hero.jpg"
          alt="Wasur National Park"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center max-w-4xl px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Sistem Informasi Keanekaragaman Hayati
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-emerald-200">
            Taman Nasional Wasur Papua
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
            {language === 'id' 
              ? 'Platform digital untuk mengeksplorasi kekayaan biodiversitas dan daya tarik ekowisata di Taman Nasional Wasur'
              : 'Digital platform to explore biodiversity richness and ecotourism attractions in Wasur National Park'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/biodiversity">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-lg px-8">
                Jelajahi Keanekaragaman Hayati
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/ecotourism">
              <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20 text-lg px-8">
                Daya Tarik Ekowisata
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Ecosystems Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('uniqueEcosystems')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === 'id'
                ? 'Wasur memiliki beragam ekosistem yang menjadi rumah bagi ribuan spesies flora dan fauna'
                : 'Wasur has diverse ecosystems that are home to thousands of flora and fauna species'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ecosystems.map((eco, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative h-48">
                  <ImageWithFallback
                    src={eco.image}
                    alt={eco.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full">
                    <eco.icon className="h-6 w-6 text-emerald-600" />
                  </div>
                </div>
                <CardHeader>
                  <CardTitle>{eco.title}</CardTitle>
                  <CardDescription>{eco.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/zones">
              <Button variant="outline" size="lg">
                Lihat Semua Zona Kawasan
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Iconic Wildlife Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('iconicWildlife')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === 'id'
                ? 'Temui satwa liar ikonik Papua yang dilindungi di habitat alaminya'
                : 'Meet iconic Papuan wildlife protected in their natural habitat'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {wildlife.map((animal, index) => {
              const images = [
                '/images/homepage-bird-paradise.jpg',
                '/images/homepage-cassowary.jpg',
                '/images/homepage-tree-kangaroo.jpg',
                '/images/homepage-deer.jpg',
                '/images/homepage-wallaby.jpg'
              ];
              
              return (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-48">
                    <ImageWithFallback
                      src={images[index]}
                      alt={animal.nama}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardHeader className="p-4">
                    <CardTitle className="text-lg">{animal.nama}</CardTitle>
                    <CardDescription className="text-sm">
                      <em>{animal.nama_ilmiah}</em>
                    </CardDescription>
                    <p className="text-xs text-gray-600 mt-2">{animal.habitat}</p>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mangrove Highlight Section */}
      <section className="py-16 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {language === 'id' ? 'Keindahan Hutan Mangrove Merauke' : 'Beauty of Merauke Mangrove Forest'}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === 'id'
                ? 'Jelajahi ekosistem mangrove yang menawan dengan jembatan kayu yang membelah hutan hijau'
                : 'Explore the enchanting mangrove ecosystem with wooden bridges cutting through the green forest'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-gray-800">
                  {language === 'id' ? 'Ekosistem Pesisir yang Unik' : 'Unique Coastal Ecosystem'}
                </h3>
                <p className="text-gray-600">
                  {language === 'id'
                    ? 'Hutan mangrove Merauke menawarkan pengalaman alam yang tak terlupakan. Dengan jembatan kayu yang membelah hutan, pengunjung dapat menjelajahi ekosistem pesisir yang kaya akan keanekaragaman hayati.'
                    : 'Merauke mangrove forest offers an unforgettable natural experience. With wooden bridges cutting through the forest, visitors can explore coastal ecosystems rich in biodiversity.'}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-emerald-600 mb-1">300+</div>
                  <div className="text-sm text-gray-600">
                    {language === 'id' ? 'Spesies Burung' : 'Bird Species'}
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-emerald-600 mb-1">50+</div>
                  <div className="text-sm text-gray-600">
                    {language === 'id' ? 'Jenis Mangrove' : 'Mangrove Types'}
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Link to="/gallery">
                  <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
                    {language === 'id' ? 'Lihat Galeri' : 'View Gallery'}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/zones">
                  <Button size="lg" variant="outline">
                    {language === 'id' ? 'Jelajahi Zona' : 'Explore Zones'}
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <MangroveImage
                src={mangroveImages[0].src}
                alt={mangroveImages[0].alt}
                caption={mangroveImages[0].caption}
                priority={true}
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {language === 'id' ? 'Destinasi Wisata Populer' : 'Popular Tourist Destinations'}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === 'id'
                ? 'Jelajahi tempat-tempat menarik di Merauke dan sekitarnya'
                : 'Explore interesting places in Merauke and surroundings'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinasis.slice(0, 6).map((destination, index) => {
              const images = [
                '/images/homepage-monument.jpg',
                '/images/homepage-park.jpg',
                '/images/homepage-border.jpg',
                '/images/homepage-national-park.jpg',
                '/images/homepage-culture.jpg',
                '/images/homepage-island.jpg'
              ];
              
              return (
                <Card key={destination.id_destinasi} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-48">
                    <ImageWithFallback
                      src={images[index]}
                      alt={destination.nama_destinasi}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-4 left-4 bg-emerald-600">
                      {destination.kategori}
                    </Badge>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{destination.nama_destinasi}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{destination.deskripsi}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{destination.aksesibilitas}</span>
                      </div>
                      <Link to="/zones">
                        <Button size="sm" variant="outline">
                          {language === 'id' ? 'Lihat Detail' : 'View Details'}
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link to="/zones">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
                {language === 'id' ? 'Lihat Semua Destinasi' : 'View All Destinations'}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {language === 'id' ? 'Siap Menjelajah Wasur?' : 'Ready to Explore Wasur?'}
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            {language === 'id'
              ? 'Rencanakan petualangan Anda sekarang dan temukan keajaiban Papua'
              : 'Plan your adventure now and discover the wonders of Papua'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/biodiversity">
              <Button size="lg" className="bg-white text-emerald-700 hover:bg-gray-100">
                Jelajahi Biodiversitas
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/info">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-emerald-700">
                Informasi Lengkap
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-emerald-400 mb-2">413,810</div>
              <div className="text-gray-300">{language === 'id' ? 'Hektar' : 'Hectares'}</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-emerald-400 mb-2">5</div>
              <div className="text-gray-300">{language === 'id' ? 'Ekosistem Unik' : 'Unique Ecosystems'}</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-emerald-400 mb-2">300+</div>
              <div className="text-gray-300">{language === 'id' ? 'Spesies Burung' : 'Bird Species'}</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-emerald-400 mb-2">1997</div>
              <div className="text-gray-300">{language === 'id' ? 'Tahun Didirikan' : 'Year Established'}</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
