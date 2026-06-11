import { useState } from 'react';
import { Link } from 'react-router';
import { Clock, Users, Camera, Compass, Heart, ShoppingBag, TreePine } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { aktivitass, destinasiAktivitass, destinasis } from '../data/mockData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function ActivitiesPage() {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { value: 'all', label: language === 'id' ? 'Semua' : 'All', icon: Compass },
    { value: 'Wildlife Watching', label: language === 'id' ? 'Pengamatan Satwa' : 'Wildlife Watching', icon: Camera },
    { value: 'Adventure', label: language === 'id' ? 'Petualangan' : 'Adventure', icon: TreePine },
    { value: 'Cultural', label: language === 'id' ? 'Budaya' : 'Cultural', icon: Heart },
    { value: 'Photography', label: 'Fotografi', icon: Camera },
  ];

  const filteredActivities = selectedCategory === 'all'
    ? aktivitass
    : aktivitass.filter(a => a.kategori === selectedCategory);

  const getDestinationsForActivity = (activityId: string) => {
    const relatedDestinations = destinasiAktivitass
      .filter(da => da.id_aktivitas === activityId)
      .map(da => {
        const destination = destinasis.find(d => d.id_destinasi === da.id_destinasi);
        return destination;
      })
      .filter(Boolean);
    return relatedDestinations;
  };

  const activityImages: { [key: string]: string } = {
    'AKT001': 'https://images.unsplash.com/photo-1652208991773-e3ab21de7056?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJkJTIwb2YlMjBwYXJhZGlzZSUyMGNvbG9yZnVsfGVufDF8fHx8MTc3MjczNTMzM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    'AKT002': 'https://images.unsplash.com/photo-1725163948717-282780982f85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMHJhaW5mb3Jlc3QlMjB0cmVra2luZ3xlbnwxfHx8fDE3NzI3MzUzMjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'AKT003': 'https://images.unsplash.com/photo-1759767119537-3ea0e5ff75de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXZhbm5hJTIwbGFuZHNjYXBlJTIwd2lsZGxpZmV8ZW58MXx8fHwxNzcyNzM1MzI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'AKT004': 'https://images.unsplash.com/photo-1758908019859-cff04d3fede4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaHdhdGVyJTIwbGFrZSUyMHRyb3BpY2FsfGVufDF8fHx8MTc3MjczNTMzM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    'AKT005': 'https://images.unsplash.com/photo-1759222051360-150632bb56c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpZ2Vub3VzJTIwY3VsdHVyZSUyMHBhcHVhfGVufDF8fHx8MTc3MjczNTMyOHww&ixlib=rb-4.1.0&q=80&w=1080',
    'AKT006': 'https://images.unsplash.com/photo-1499604762713-81ebb3ef7604?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMHZpbGxhZ2UlMjBwYXB1YXxlbnwxfHx8fDE3NzI3MzUzMzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'AKT007': 'https://images.unsplash.com/photo-1758653003914-021c2163d179?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5ncm92ZSUyMGZvcmVzdCUyMGJvYXJkd2Fsa3xlbnwxfHx8fDE3NzI3MzUzMjd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'AKT008': 'https://images.unsplash.com/photo-1659566238417-b374644e2b95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVlJTIwa2FuZ2Fyb28lMjB3aWxkbGlmZXxlbnwxfHx8fDE3NzI3MzQxNDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-emerald-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {language === 'id' ? 'Aktivitas Ekowisata' : 'Ecotourism Activities'}
          </h1>
          <p className="text-xl max-w-3xl">
            {language === 'id'
              ? 'Nikmati berbagai aktivitas ekowisata yang ramah lingkungan dan mendukung konservasi'
              : 'Enjoy various eco-friendly tourism activities that support conservation'}
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-white border-b py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`px-4 py-2 rounded-full flex items-center gap-2 transition-colors ${
                    selectedCategory === cat.value
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Activities Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredActivities.map((activity) => {
              const destinations = getDestinationsForActivity(activity.id_aktivitas);

              return (
                <Card key={activity.id_aktivitas} className="overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="md:flex">
                    <div className="md:w-2/5 relative h-64 md:h-auto">
                      <ImageWithFallback
                        src={activityImages[activity.id_aktivitas]}
                        alt={activity.nama_aktivitas}
                        className="w-full h-full object-cover"
                      />
                      <Badge className="absolute top-4 left-4 bg-emerald-600">
                        {activity.kategori}
                      </Badge>
                    </div>

                    <div className="md:w-3/5 flex flex-col">
                      <CardHeader>
                        <CardTitle className="text-2xl">{activity.nama_aktivitas}</CardTitle>
                        <CardDescription className="text-base">{activity.deskripsi}</CardDescription>
                      </CardHeader>

                      <CardContent className="flex-1 space-y-4">
                        <div className="flex items-center text-sm text-gray-600">
                          <Clock className="h-5 w-5 mr-2 text-emerald-600" />
                          <span>
                            {language === 'id' ? 'Durasi:' : 'Duration:'}{' '}
                            {activity.durasi_estimasi_jam} {language === 'id' ? 'jam' : 'hours'}
                          </span>
                        </div>

                        {destinations.length > 0 && (
                          <div>
                            <p className="text-sm font-semibold mb-2 flex items-center">
                              <Users className="h-4 w-4 mr-2 text-emerald-600" />
                              {language === 'id' ? 'Tersedia di:' : 'Available at:'}
                            </p>
                            <div className="space-y-1">
                              {destinations.map((dest: any) => (
                                <div key={dest.id_destinasi} className="text-sm text-gray-600">
                                  • {dest.nama_destinasi}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="pt-4">
                          <Link to={`/booking?activity=${activity.id_aktivitas}`}>
                            <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                              {language === 'id' ? 'Pesan Aktivitas' : 'Book Activity'}
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 text-center">
            {language === 'id' ? 'Tips Ekowisata Bertanggung Jawab' : 'Responsible Ecotourism Tips'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Heart className="h-5 w-5 mr-2 text-emerald-600" />
                  {language === 'id' ? 'Hormati Alam' : 'Respect Nature'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  {language === 'id'
                    ? 'Jangan merusak atau mengambil flora dan fauna. Jaga jarak aman dari satwa liar.'
                    : 'Do not damage or take flora and fauna. Keep a safe distance from wildlife.'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TreePine className="h-5 w-5 mr-2 text-emerald-600" />
                  {language === 'id' ? 'Kurangi Jejak' : 'Reduce Impact'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  {language === 'id'
                    ? 'Bawa pulang sampah Anda. Gunakan jalur yang sudah ada, jangan membuat jalur baru.'
                    : 'Take your trash with you. Use existing paths, don\'t create new ones.'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <ShoppingBag className="h-5 w-5 mr-2 text-emerald-600" />
                  {language === 'id' ? 'Dukung Lokal' : 'Support Local'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  {language === 'id'
                    ? 'Gunakan pemandu lokal dan beli kerajinan dari masyarakat setempat.'
                    : 'Use local guides and buy crafts from local communities.'}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
