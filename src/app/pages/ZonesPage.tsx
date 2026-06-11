import { useState } from 'react';
import { Map, Info } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { trailConditions } from '../data/mockData';
import { RealZoneMap } from '../components/RealZoneMap';

export function ZonesPage() {
  const { language } = useLanguage();
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-emerald-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {language === 'id' ? 'Zona Kawasan' : 'Zone Areas'}
          </h1>
          <p className="text-xl max-w-3xl">
            {language === 'id'
              ? 'Taman Nasional Wasur terbagi dalam 5 zona utama dengan karakteristik ekosistem yang unik'
              : 'Wasur National Park is divided into 5 main zones with unique ecosystem characteristics'}
          </p>
        </div>
      </section>

      {/* Interactive Map */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Map className="h-6 w-6 mr-2 text-emerald-600" />
                {language === 'id' ? 'Peta Interaktif Zona' : 'Interactive Zone Map'}
              </CardTitle>
              <CardDescription>
                {language === 'id'
                  ? 'Klik pada zona di bawah untuk melihat detail lebih lanjut'
                  : 'Click on zones below to see more details'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
                <div className="lg:col-span-1">
                  <RealZoneMap 
                    selectedZone={selectedZone}
                    onDestinationSelect={setSelectedDestination}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Trail Conditions */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 flex items-center">
            <Info className="h-8 w-8 mr-3 text-emerald-600" />
            {language === 'id' ? 'Kondisi Jalur Terkini' : 'Current Trail Conditions'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {trailConditions.map((trail, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{trail.nama_jalur}</CardTitle>
                    <Badge
                      variant={trail.status === 'Buka' ? 'default' : 'destructive'}
                      className={trail.status === 'Buka' ? 'bg-emerald-600' : ''}
                    >
                      {trail.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center">
                      <span className="font-semibold mr-2">{language === 'id' ? 'Kondisi:' : 'Condition:'}</span>
                      <span className={trail.kondisi === 'Baik' ? 'text-emerald-600' : 'text-yellow-600'}>
                        {trail.kondisi}
                      </span>
                    </div>
                    <div className="text-gray-600">{trail.catatan}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
