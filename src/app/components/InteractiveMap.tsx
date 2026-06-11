import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Icon, LatLngBounds } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { destinasis, zonas } from '../data/mockData';
import { useLanguage } from '../contexts/LanguageContext';

// Fix for default markers in React Leaflet
delete (Icon.Default.prototype as any)._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons for different zone types
const createCustomIcon = (color: string) => new Icon({
  iconUrl: `data:image/svg+xml;base64,${btoa(`
    <svg width="25" height="41" viewBox="0 0 25 41" xmlns="http://www.w3.org/2000/svg">
      <path fill="${color}" stroke="#fff" stroke-width="2" d="M12.5 0C5.6 0 0 5.6 0 12.5c0 12.5 12.5 28.5 12.5 28.5s12.5-16 12.5-28.5C25 5.6 19.4 0 12.5 0z"/>
      <circle fill="#fff" cx="12.5" cy="12.5" r="6"/>
    </svg>
  `)}`,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const zoneIcons = {
  'Urban Area': createCustomIcon('#dc2626'), // Red for city
  'Coastal Area': createCustomIcon('#0ea5e9'), // Blue for coastal
  'National Park': createCustomIcon('#16a34a'), // Green for park
  'Border Area': createCustomIcon('#8b5cf6'), // Purple for border
  'Natural Wonder': createCustomIcon('#eab308'), // Yellow for natural
};

// Parse coordinate string to lat/lng
const parseCoordinates = (coordString: string): [number, number] => {
  const parts = coordString.split(', ');
  const lat = parseFloat(parts[0].replace('°S', '')) * -1; // South is negative
  const lng = parseFloat(parts[1].replace('°E', '')); // East is positive
  return [lat, lng];
};

// Component to fit map bounds
function FitBounds({ destinations }: { destinations: typeof destinasis }) {
  const map = useMap();
  
  useEffect(() => {
    if (destinations.length > 0) {
      const bounds = new LatLngBounds([]);
      destinations.forEach(dest => {
        const [lat, lng] = parseCoordinates(dest.lokasi_koordinat);
        bounds.extend([lat, lng]);
      });
      map.fitBounds(bounds, { padding: [20, 20] });
    }
  }, [map, destinations]);
  
  return null;
}

interface InteractiveMapProps {
  selectedZone?: string | null;
  onDestinationSelect?: (destinationId: string) => void;
}

export function InteractiveMap({ selectedZone, onDestinationSelect }: InteractiveMapProps) {
  const { language } = useLanguage();
  const [filteredDestinations, setFilteredDestinations] = useState(destinasis);

  useEffect(() => {
    if (selectedZone) {
      // Filter destinations based on selected zone
      const zoneData = zonas.find(z => z.id_zona === selectedZone);
      if (zoneData) {
        const filtered = destinasis.filter(dest => {
          // Match destinations to zones based on category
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
        setFilteredDestinations(filtered);
      }
    } else {
      setFilteredDestinations(destinasis);
    }
  }, [selectedZone]);

  // Center of Wasur National Park (approximate)
  const center: [number, number] = [-8.4, 140.8];

  return (
    <div className="h-96 w-full rounded-lg overflow-hidden border">
      <MapContainer
        center={center}
        zoom={10}
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <FitBounds destinations={filteredDestinations} />
        
        {filteredDestinations.map((destination) => {
          const [lat, lng] = parseCoordinates(destination.lokasi_koordinat);
          const zoneType = zonas.find(z => {
            switch (z.tipe_zona) {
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
          })?.tipe_zona || 'Urban Area';
          
          return (
            <Marker
              key={destination.id_destinasi}
              position={[lat, lng]}
              icon={zoneIcons[zoneType as keyof typeof zoneIcons]}
              eventHandlers={{
                click: () => onDestinationSelect?.(destination.id_destinasi)
              }}
            >
              <Popup>
                <div className="p-2 min-w-48">
                  <h3 className="font-semibold text-lg mb-2">
                    {destination.nama_destinasi}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">
                    {destination.deskripsi}
                  </p>
                  <div className="space-y-1 text-xs">
                    <div>
                      <span className="font-medium">
                        {language === 'id' ? 'Kategori: ' : 'Category: '}
                      </span>
                      {destination.kategori}
                    </div>
                    <div>
                      <span className="font-medium">
                        {language === 'id' ? 'Luas: ' : 'Area: '}
                      </span>
                      {destination.luas_area.toLocaleString()} ha
                    </div>
                    <div>
                      <span className="font-medium">
                        {language === 'id' ? 'Akses: ' : 'Access: '}
                      </span>
                      {destination.aksesibilitas}
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}