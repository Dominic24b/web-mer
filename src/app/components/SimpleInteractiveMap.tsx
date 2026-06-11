import { useState } from 'react';
import { destinasis, zonas } from '../data/mockData';
import { useLanguage } from '../contexts/LanguageContext';
import { MapPin, Layers } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

interface SimpleInteractiveMapProps {
  selectedZone?: string | null;
  onDestinationSelect?: (destinationId: string) => void;
}

export function SimpleInteractiveMap({ selectedZone, onDestinationSelect }: SimpleInteractiveMapProps) {
  const { language } = useLanguage();
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);

  // Filter destinations based on selected zone
  const getFilteredDestinations = () => {
    if (!selectedZone) return destinasis;
    
    const zoneData = zonas.find(z => z.id_zona === selectedZone);
    if (!zoneData) return destinasis;

    return destinasis.filter(dest => {
      switch (zoneData.tipe_zona) {
        case 'Urban Area':
          return ['Tourist Attraction', 'Park'].includes(dest.kategori);
        case 'Coastal Area':
          return ['Beach', 'Water Park'].includes(dest.kategori);
        case 'National Park':
          return dest.kategori === 'National Park';
        case 'Border Area':
          return dest.kategori === 'Tourist Attraction' && dest.nama_destinasi.includes('Tugu');
        case 'Natural Wonder':
          return ['Natural Wonder', 'Island'].includes(dest.kategori);
        default:
          return true;
      }
    });
  };

  const filteredDestinations = getFilteredDestinations();

  const handleDestinationClick = (destinationId: string) => {
    setSelectedDestination(destinationId);
    onDestinationSelect?.(destinationId);
  };

  const getZoneColor = (kategori: string): string => {
    switch (kategori) {
      case 'Tourist Attraction':
      case 'Park':
        return 'bg-red-500';
      case 'Beach':
      case 'Water Park':
        return 'bg-blue-500';
      case 'National Park':
        return 'bg-green-500';
      case 'Natural Wonder':
      case 'Island':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-4">
      {/* Interactive Zone Map */}
      <div className="h-96 w-full rounded-lg overflow-hidden border bg-blue-50 relative">
        <svg 
          viewBox="0 0 800 400" 
          className="w-full h-full"
          style={{ background: 'linear-gradient(to bottom, #e8f5e8 0%, #c8e6c9 50%, #a5d6a7 100%)' }}
        >
          {/* Background */}
          <rect width="800" height="400" fill="url(#zoneGradient)" />
          
          {/* Gradient Definitions */}
          <defs>
            <linearGradient id="zoneGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e8f5e8" />
              <stop offset="50%" stopColor="#c8e6c9" />
              <stop offset="100%" stopColor="#81c784" />
            </linearGradient>
          </defs>
          
          {/* Zone Areas */}
          {zonas.map((zona, index) => {
            const zoneAreas = [
              { path: "M 300 150 Q 400 140 500 160 L 520 200 Q 500 240 450 250 L 350 240 Q 300 220 300 180 Z", color: "#f44336" }, // Urban Area
              { path: "M 150 200 Q 250 180 350 200 L 380 240 Q 350 280 250 290 L 150 280 Q 120 250 150 220 Z", color: "#2196f3" }, // Coastal Area  
              { path: "M 450 180 Q 600 160 700 200 L 720 280 Q 650 320 550 310 L 450 290 Q 420 240 450 200 Z", color: "#4caf50" }, // National Park
              { path: "M 500 300 Q 600 290 650 320 L 670 360 Q 620 380 550 370 L 500 360 Q 480 340 500 320 Z", color: "#9c27b0" }, // Border Area
              { path: "M 100 120 Q 200 100 280 130 L 300 170 Q 250 200 180 190 L 100 180 Q 80 150 100 140 Z", color: "#ff9800" }, // Natural Wonder
            ];
            
            const area = zoneAreas[index];
            const isSelected = selectedZone === zona.id_zona;
            
            return (
              <g key={zona.id_zona}>
                <path 
                  d={area.path}
                  fill={area.color}
                  opacity={isSelected ? "0.8" : "0.4"}
                  stroke={isSelected ? "#333" : area.color}
                  strokeWidth={isSelected ? "3" : "1"}
                  className="cursor-pointer transition-all"
                />
                
                {/* Zone Label */}
                <text 
                  x={index === 0 ? 400 : index === 1 ? 250 : index === 2 ? 600 : index === 3 ? 575 : 190} 
                  y={index === 0 ? 200 : index === 1 ? 240 : index === 2 ? 240 : index === 3 ? 340 : 155}
                  fontSize="12" 
                  fontWeight="bold" 
                  fill="white" 
                  textAnchor="middle"
                  className="cursor-pointer"
                >
                  {zona.nama_zona.split(' ').slice(-1)[0]}
                </text>
              </g>
            );
          })}
          
          {/* Destination Points */}
          {filteredDestinations.map((destination, index) => {
            // Position destinations within their zones
            const positions = [
              { x: 400, y: 200 }, // Urban center
              { x: 250, y: 240 }, // Coastal
              { x: 600, y: 240 }, // National Park
              { x: 575, y: 340 }, // Border
              { x: 190, y: 155 }, // Natural Wonder
            ];
            
            // Find zone for this destination
            let zoneIndex = 0;
            zonas.forEach((zona, idx) => {
              const matchesZone = (() => {
                switch (zona.tipe_zona) {
                  case 'Urban Area':
                    return ['Tourist Attraction', 'Park'].includes(destination.kategori);
                  case 'Coastal Area':
                    return ['Beach', 'Water Park'].includes(destination.kategori);
                  case 'National Park':
                    return destination.kategori === 'National Park';
                  case 'Border Area':
                    return destination.kategori === 'Tourist Attraction' && destination.nama_destinasi.includes('Tugu');
                  case 'Natural Wonder':
                    return ['Natural Wonder', 'Island'].includes(destination.kategori);
                  default:
                    return false;
                }
              })();
              
              if (matchesZone) zoneIndex = idx;
            });
            
            const basePos = positions[zoneIndex];
            const offset = index * 15; // Spread destinations within zone
            const pos = { 
              x: basePos.x + (offset % 30) - 15, 
              y: basePos.y + Math.floor(offset / 30) * 20 - 10 
            };
            
            const isSelected = selectedDestination === destination.id_destinasi;
            
            return (
              <g key={destination.id_destinasi}>
                <circle 
                  cx={pos.x} 
                  cy={pos.y} 
                  r={isSelected ? "8" : "6"} 
                  fill={isSelected ? "#ff5722" : "#fff"} 
                  stroke={isSelected ? "#d84315" : "#666"} 
                  strokeWidth="2"
                  className="cursor-pointer transition-all"
                  onClick={() => handleDestinationClick(destination.id_destinasi)}
                />
                
                <text 
                  x={pos.x} 
                  y={pos.y + 3} 
                  fontSize="8" 
                  fontWeight="bold" 
                  fill={isSelected ? "white" : "#333"} 
                  textAnchor="middle"
                  className="cursor-pointer"
                  onClick={() => handleDestinationClick(destination.id_destinasi)}
                >
                  {index + 1}
                </text>
              </g>
            );
          })}
          
          {/* Compass */}
          <g transform="translate(720, 50)">
            <circle cx="0" cy="0" r="25" fill="white" stroke="#666" strokeWidth="1" opacity="0.9" />
            <text x="0" y="-15" fontSize="12" fontWeight="bold" fill="#d32f2f" textAnchor="middle">N</text>
            <line x1="0" y1="-20" x2="0" y2="-10" stroke="#d32f2f" strokeWidth="2" />
          </g>
          
          {/* Zone Legend */}
          <g transform="translate(50, 50)">
            <rect x="0" y="0" width="140" height="120" fill="white" stroke="#ccc" strokeWidth="1" rx="5" opacity="0.95" />
            <text x="10" y="15" fontSize="12" fontWeight="bold" fill="#333">Zona Kawasan</text>
            
            {zonas.slice(0, 5).map((zona, index) => {
              const colors = ["#f44336", "#2196f3", "#4caf50", "#9c27b0", "#ff9800"];
              return (
                <g key={zona.id_zona}>
                  <rect x="10" y={25 + index * 15} width="12" height="8" fill={colors[index]} opacity="0.7" />
                  <text x="28" y={32 + index * 15} fontSize="9" fill="#333">
                    {zona.nama_zona.split(' ').slice(-2).join(' ')}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>

        {/* Zone Info Overlay */}
        {selectedZone && (
          <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
            <div className="text-sm">
              <div className="font-semibold text-emerald-800">
                {zonas.find(z => z.id_zona === selectedZone)?.nama_zona}
              </div>
              <div className="text-gray-600 text-xs mt-1">
                {zonas.find(z => z.id_zona === selectedZone)?.tipe_zona}
              </div>
              <div className="text-gray-600 text-xs">
                {filteredDestinations.length} destinasi
              </div>
            </div>
          </div>
        )}

        {/* Selected Destination Info */}
        {selectedDestination && (
          <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
            <div className="text-sm">
              <div className="font-semibold text-emerald-800">
                {destinasis.find(d => d.id_destinasi === selectedDestination)?.nama_destinasi}
              </div>
              <div className="text-gray-600 text-xs mt-1">
                {destinasis.find(d => d.id_destinasi === selectedDestination)?.kategori}
              </div>
            </div>
          </div>
        )}
        
        {/* Map Title */}
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
          <div className="text-sm">
            <div className="font-semibold text-emerald-800">
              {language === 'id' ? 'Peta Zona Kawasan' : 'Zone Area Map'}
            </div>
            <div className="text-gray-600 text-xs mt-1">
              {language === 'id' ? 'Taman Nasional Wasur' : 'Wasur National Park'}
            </div>
          </div>
        </div>
      </div>

      {/* Destinations List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDestinations.map((destination) => (
          <Card 
            key={destination.id_destinasi}
            className={`cursor-pointer transition-all hover:shadow-md ${
              selectedDestination === destination.id_destinasi ? 'ring-2 ring-emerald-500' : ''
            }`}
            onClick={() => handleDestinationClick(destination.id_destinasi)}
          >
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <CardTitle className="text-base">{destination.nama_destinasi}</CardTitle>
                <div className={`w-3 h-3 rounded-full ${getZoneColor(destination.kategori)}`} />
              </div>
              <Badge variant="outline" className="w-fit text-xs">
                {destination.kategori}
              </Badge>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                {destination.deskripsi}
              </p>
              <div className="flex items-center text-xs text-gray-500">
                <MapPin className="h-3 w-3 mr-1" />
                <span>{destination.aksesibilitas}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredDestinations.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">
            {language === 'id' 
              ? 'Tidak ada destinasi dalam zona ini' 
              : 'No destinations in this zone'}
          </p>
        </div>
      )}
    </div>
  );
}