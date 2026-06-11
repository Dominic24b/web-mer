import React, { useState } from 'react';
import { Search, Filter, Eye, MapPin, Calendar } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { wildlife, zonas } from '../data/mockData';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export function BiodiversityPage() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedHabitat, setSelectedHabitat] = useState('all');

  const filteredWildlife = wildlife.filter(animal => {
    const matchesSearch = animal.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         animal.nama_ilmiah.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesHabitat = selectedHabitat === 'all' || animal.habitat.includes(selectedHabitat);
    return matchesSearch && matchesHabitat;
  });

  const habitats = ['all', 'Hutan Hujan Tropis', 'Mangrove', 'Savana', 'Danau'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Keanekaragaman Hayati Wasur
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Jelajahi kekayaan flora dan fauna endemik Papua di Taman Nasional Wasur
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600 mb-2">200+</div>
              <div className="text-gray-600">Spesies Burung</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600 mb-2">50+</div>
              <div className="text-gray-600">Mamalia</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600 mb-2">100+</div>
              <div className="text-gray-600">Reptil & Amfibi</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600 mb-2">5</div>
              <div className="text-gray-600">Ekosistem Utama</div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="py-8 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Cari nama spesies atau nama ilmiah..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {habitats.map((habitat) => (
                <Button
                  key={habitat}
                  variant={selectedHabitat === habitat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedHabitat(habitat)}
                  className="whitespace-nowrap"
                >
                  {habitat === 'all' ? 'Semua Habitat' : habitat}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Wildlife Grid */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredWildlife.map((animal, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
                  <Eye className="h-12 w-12 text-emerald-600" />
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl">{animal.nama}</CardTitle>
                      <p className="text-sm text-gray-600 italic">{animal.nama_ilmiah}</p>
                    </div>
                    <Badge variant={animal.status === 'Dilindungi' ? 'destructive' : 'secondary'}>
                      {animal.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-2" />
                      {animal.habitat}
                    </div>
                    <p className="text-sm text-gray-700">{animal.deskripsi}</p>
                    <Button variant="outline" size="sm" className="w-full">
                      Lihat Detail
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Ecosystem Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ekosistem Taman Nasional Wasur
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Lima ekosistem utama yang membentuk keanekaragaman hayati unik di Wasur
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {zonas.map((zona) => (
              <Card key={zona.id_zona} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{zona.nama_zona}</CardTitle>
                  <Badge variant="outline">{zona.tipe_zona}</Badge>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="text-sm text-gray-600">
                      <strong>Luas:</strong> {zona.luas_zona.toLocaleString()} Ha
                    </div>
                    <p className="text-sm text-gray-700">{zona.deskripsi}</p>
                    <Button variant="outline" size="sm" className="w-full">
                      Jelajahi Zona
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Conservation Status */}
      <div className="py-16 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Status Konservasi
            </h2>
            <p className="text-lg text-gray-600">
              Upaya pelestarian keanekaragaman hayati di Taman Nasional Wasur
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <CardTitle className="text-emerald-600">Spesies Dilindungi</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-emerald-600 mb-2">85%</div>
                <p className="text-gray-600">dari total spesies fauna</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardHeader>
                <CardTitle className="text-blue-600">Habitat Terjaga</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-blue-600 mb-2">413,810</div>
                <p className="text-gray-600">hektar kawasan konservasi</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardHeader>
                <CardTitle className="text-orange-600">Program Penelitian</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-orange-600 mb-2">25+</div>
                <p className="text-gray-600">penelitian aktif per tahun</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}