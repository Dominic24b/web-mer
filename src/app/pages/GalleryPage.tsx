import { useState } from 'react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useLanguage } from '../contexts/LanguageContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card } from '../components/ui/card';
import { Dialog, DialogContent, DialogTrigger } from '../components/ui/dialog';
import { Play, Camera, Video, Image as ImageIcon } from 'lucide-react';
import Masonry from 'react-responsive-masonry';
import { MangroveGallery } from '../components/MangroveGallery';
import { mangroveImages } from '../data/mockData';

export function GalleryPage() {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const photos = [
    {
      id: 1,
      url: '/images/gallery-bird-paradise.jpg',
      title: language === 'id' ? 'Cenderawasih' : 'Bird of Paradise',
      category: 'wildlife',
    },
    {
      id: 2,
      url: '/images/gallery-rainforest.jpg',
      title: language === 'id' ? 'Hutan Hujan Tropis' : 'Tropical Rainforest',
      category: 'landscape',
    },
    {
      id: 3,
      url: '/images/gallery-tree-kangaroo.jpg',
      title: language === 'id' ? 'Kanguru Pohon' : 'Tree Kangaroo',
      category: 'wildlife',
    },
    {
      id: 4,
      url: '/images/gallery-marind-culture.jpg',
      title: language === 'id' ? 'Budaya Suku Marind' : 'Marind Culture',
      category: 'culture',
    },
    {
      id: 5,
      url: '/images/gallery-savanna.jpg',
      title: language === 'id' ? 'Savana Wasur' : 'Wasur Savanna',
      category: 'landscape',
    },
    {
      id: 6,
      url: '/images/gallery-mangrove.jpg',
      title: language === 'id' ? 'Hutan Mangrove' : 'Mangrove Forest',
      category: 'landscape',
    },
    {
      id: 7,
      url: '/images/gallery-cassowary.jpg',
      title: language === 'id' ? 'Kasuari' : 'Cassowary',
      category: 'wildlife',
    },
    {
      id: 8,
      url: '/images/gallery-lake.jpg',
      title: language === 'id' ? 'Danau Rombebai' : 'Rombebai Lake',
      category: 'landscape',
    },
    {
      id: 9,
      url: '/images/gallery-wallaby.jpg',
      title: 'Wallaby',
      category: 'wildlife',
    },
    {
      id: 10,
      url: '/images/gallery-landscape.jpg',
      title: language === 'id' ? 'Pemandangan Alam' : 'Natural Landscape',
      category: 'landscape',
    },
    {
      id: 11,
      url: '/images/gallery-village.jpg',
      title: language === 'id' ? 'Desa Tradisional' : 'Traditional Village',
      category: 'culture',
    },
    {
      id: 12,
      url: '/images/gallery-deer.jpg',
      title: language === 'id' ? 'Rusa Timor' : 'Timor Deer',
      category: 'wildlife',
    },
  ];

  const videos = [
    {
      id: 'v1',
      thumbnail: '/images/gallery-video-drone.jpg',
      title: language === 'id' ? 'Drone Tour Taman Nasional Wasur' : 'Wasur National Park Drone Tour',
      duration: '5:42',
    },
    {
      id: 'v2',
      thumbnail: '/images/gallery-video-bird.jpg',
      title: language === 'id' ? 'Tarian Kawin Cenderawasih' : 'Bird of Paradise Mating Dance',
      duration: '3:15',
    },
    {
      id: 'v3',
      thumbnail: '/images/gallery-video-culture.jpg',
      title: language === 'id' ? 'Kehidupan Suku Marind' : 'Life of Marind Tribe',
      duration: '8:20',
    },
  ];

  const filteredPhotos = selectedCategory === 'all' 
    ? photos 
    : photos.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-emerald-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {language === 'id' ? 'Galeri Multimedia' : 'Multimedia Gallery'}
          </h1>
          <p className="text-xl max-w-3xl">
            {language === 'id'
              ? 'Jelajahi keindahan Taman Nasional Wasur melalui foto dan video'
              : 'Explore the beauty of Wasur National Park through photos and videos'}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="photos" className="space-y-8">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
              <TabsTrigger value="photos" className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4" />
                {language === 'id' ? 'Foto' : 'Photos'}
              </TabsTrigger>
              <TabsTrigger value="videos" className="flex items-center gap-2">
                <Video className="h-4 w-4" />
                {language === 'id' ? 'Video' : 'Videos'}
              </TabsTrigger>
              <TabsTrigger value="360" className="flex items-center gap-2">
                <Camera className="h-4 w-4" />
                360°
              </TabsTrigger>
            </TabsList>

            {/* Photos Tab */}
            <TabsContent value="photos" className="space-y-6">
              {/* Mangrove Gallery Section */}
              <div className="mb-12">
                <MangroveGallery 
                  images={mangroveImages}
                  layout="grid"
                  className="mb-8"
                />
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-3 justify-center">
                {[
                  { value: 'all', label: language === 'id' ? 'Semua' : 'All' },
                  { value: 'wildlife', label: language === 'id' ? 'Satwa Liar' : 'Wildlife' },
                  { value: 'landscape', label: language === 'id' ? 'Pemandangan' : 'Landscape' },
                  { value: 'culture', label: language === 'id' ? 'Budaya' : 'Culture' },
                ].map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setSelectedCategory(cat.value)}
                    className={`px-4 py-2 rounded-full transition-colors ${
                      selectedCategory === cat.value
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Masonry Grid */}
              <Masonry columnsCount={3} gutter="16px">
                {filteredPhotos.map((photo) => (
                  <Dialog key={photo.id}>
                    <DialogTrigger asChild>
                      <div className="cursor-pointer group overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow">
                        <div className="relative">
                          <ImageWithFallback
                            src={photo.url}
                            alt={photo.title}
                            className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                              <p className="font-semibold">{photo.title}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl">
                      <ImageWithFallback
                        src={photo.url}
                        alt={photo.title}
                        className="w-full h-auto"
                      />
                      <p className="text-center font-semibold mt-4">{photo.title}</p>
                    </DialogContent>
                  </Dialog>
                ))}
              </Masonry>
            </TabsContent>

            {/* Videos Tab */}
            <TabsContent value="videos" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {videos.map((video) => (
                  <Card key={video.id} className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group">
                    <div className="relative">
                      <ImageWithFallback
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-64 object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                        <div className="bg-white/90 rounded-full p-4">
                          <Play className="h-12 w-12 text-emerald-600" fill="currentColor" />
                        </div>
                      </div>
                      <div className="absolute bottom-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                        {video.duration}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold">{video.title}</h3>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* 360 Tab */}
            <TabsContent value="360">
              <div className="text-center py-12">
                <div className="bg-white rounded-lg p-12 max-w-2xl mx-auto">
                  <Camera className="h-20 w-20 mx-auto mb-6 text-emerald-600" />
                  <h3 className="text-2xl font-bold mb-4">
                    {language === 'id' ? 'Virtual Tour 360°' : '360° Virtual Tour'}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {language === 'id'
                      ? 'Jelajahi Taman Nasional Wasur secara virtual dengan teknologi 360°'
                      : 'Explore Wasur National Park virtually with 360° technology'}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                      <h4 className="font-semibold mb-2">
                        {language === 'id' ? 'Hutan Mangrove 360°' : 'Mangrove Forest 360°'}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {language === 'id' ? 'Tour virtual boardwalk mangrove' : 'Virtual mangrove boardwalk tour'}
                      </p>
                    </Card>
                    <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                      <h4 className="font-semibold mb-2">
                        {language === 'id' ? 'Savana 360°' : 'Savanna 360°'}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {language === 'id' ? 'Panorama savana yang luas' : 'Vast savanna panorama'}
                      </p>
                    </Card>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
