import React, { useState, useRef, useEffect } from 'react';
import { destinasis, zonas } from '../data/mockData';
import { useLanguage } from '../contexts/LanguageContext';
import { MapPin, Layers, ZoomIn, ZoomOut, RotateCcw, Navigation, Clock, Route, X, Car, MapIcon } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { RouteCalculator, RouteData, Coordinate } from '../utils/RouteCalculator';
import { RouteDisplay } from './routing/RouteDisplay';

// Merauke region center coordinates (more accurate)
const MERAUKE_CENTER = {
  lat: -8.4833,
  lng: 140.4167
};

// Zone-specific center coordinates for better zoom
const ZONE_CENTERS = {
  'ZN001': { lat: -8.4833, lng: 140.4167, zoom: 14 }, // Pusat Kota Merauke
  'ZN002': { lat: -8.5200, lng: 140.3100, zoom: 13 }, // Area Pantai Merauke
  'ZN003': { lat: -8.3000, lng: 140.7000, zoom: 11 }, // Taman Nasional Wasur
  'ZN004': { lat: -8.8500, lng: 140.6000, zoom: 13 }, // Area Perbatasan Sota
  'ZN005': { lat: -8.4000, lng: 140.3500, zoom: 12 }  // Area Wisata Alam
};

// Parse coordinate string to lat/lng
const parseCoordinates = (coordString: string): { lat: number; lng: number } => {
  const parts = coordString.split(', ');
  const lat = parseFloat(parts[0].replace('°S', '')) * -1;
  const lng = parseFloat(parts[1].replace('°E', ''));
  return { lat, lng };
};

// Convert lat/lng to tile coordinates
const latLngToTile = (lat: number, lng: number, zoom: number) => {
  const latRad = lat * Math.PI / 180;
  const n = Math.pow(2, zoom);
  const x = Math.floor((lng + 180) / 360 * n);
  const y = Math.floor((1 - Math.asinh(Math.tan(latRad)) / Math.PI) / 2 * n);
  return { x, y };
};

interface RealZoneMapProps {
  selectedZone?: string | null;
  onDestinationSelect?: (destinationId: string) => void;
}

export function RealZoneMap({ selectedZone, onDestinationSelect }: RealZoneMapProps) {
  const { language } = useLanguage();
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);
  const [activeRoute, setActiveRoute] = useState<RouteData | null>(null);
  const [showRouteDetails, setShowRouteDetails] = useState(false);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(11);
  const [mapCenter, setMapCenter] = useState(MERAUKE_CENTER);
  const [mapType, setMapType] = useState<'street' | 'satellite'>('satellite');
  const [routePoints, setRoutePoints] = useState<Array<{lat: number, lng: number}>>([]);
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  // Auto-zoom to selected zone
  useEffect(() => {
    if (selectedZone && ZONE_CENTERS[selectedZone as keyof typeof ZONE_CENTERS]) {
      const zoneCenter = ZONE_CENTERS[selectedZone as keyof typeof ZONE_CENTERS];
      setMapCenter({ lat: zoneCenter.lat, lng: zoneCenter.lng });
      setZoomLevel(zoneCenter.zoom);
    } else {
      setMapCenter(MERAUKE_CENTER);
      setZoomLevel(11);
    }
  }, [selectedZone]);

  // Filter destinations based on selected zone
  const getFilteredDestinations = () => {
    if (!selectedZone) return destinasis; // Show all destinations when no zone selected
    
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
    
    // Auto-zoom to destination
    const destination = destinasis.find(d => d.id_destinasi === destinationId);
    if (destination) {
      const coords = parseCoordinates(destination.lokasi_koordinat);
      setMapCenter(coords);
      setZoomLevel(16); // Closer zoom for destination details
    }
  };

  const handleShowRoute = (destinationId: string) => {
    const destination = destinasis.find(d => d.id_destinasi === destinationId);
    if (destination) {
      try {
        setRouteError(null);
        const coords = parseCoordinates(destination.lokasi_koordinat);
        
        // Calculate route using RouteCalculator
        const routeData = RouteCalculator.calculateRoute(
          destinationId,
          MERAUKE_CENTER,
          coords,
          destination.aksesibilitas
        );
        
        setActiveRoute(routeData);
        setSelectedRoute(destinationId);
        setShowRouteDetails(true);
        
        // Generate route points for visualization
        const points = generateRoutePoints(MERAUKE_CENTER, coords);
        setRoutePoints(points);
        
        // Auto-zoom to show both points
        const bounds = {
          minLat: Math.min(MERAUKE_CENTER.lat, coords.lat) - 0.01,
          maxLat: Math.max(MERAUKE_CENTER.lat, coords.lat) + 0.01,
          minLng: Math.min(MERAUKE_CENTER.lng, coords.lng) - 0.01,
          maxLng: Math.max(MERAUKE_CENTER.lng, coords.lng) + 0.01
        };
        
        const centerLat = (bounds.minLat + bounds.maxLat) / 2;
        const centerLng = (bounds.minLng + bounds.maxLng) / 2;
        
        setMapCenter({ lat: centerLat, lng: centerLng });
        setZoomLevel(12);
      } catch (error) {
        console.error('Route calculation error:', error);
        setRouteError(language === 'id' 
          ? 'Gagal menghitung rute. Periksa koordinat destinasi.' 
          : 'Failed to calculate route. Please check destination coordinates.');
        setActiveRoute(null);
        setShowRouteDetails(false);
      }
    }
  };

  // Generate simple route points between two coordinates (kept for backward compatibility)
  const generateRoutePoints = (start: {lat: number, lng: number}, end: {lat: number, lng: number}): Array<{lat: number, lng: number}> => {
    // Use RouteCalculator for better route generation
    try {
      const waypoints = RouteCalculator.generateRoutePoints(start, end, 20);
      return waypoints;
    } catch (error) {
      console.error('Error generating route points:', error);
      // Fallback to simple linear interpolation
      const points: Array<{lat: number, lng: number}> = [];
      const steps = 20;
      
      for (let i = 0; i <= steps; i++) {
        const ratio = i / steps;
        const lat = start.lat + (end.lat - start.lat) * ratio;
        const lng = start.lng + (end.lng - start.lng) * ratio;
        points.push({ lat, lng });
      }
      
      return points;
    }
  };

  // Calculate distance from Merauke center
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  // Get tile URL based on map type
  const getTileUrl = (x: number, y: number, z: number) => {
    if (mapType === 'satellite') {
      return `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`;
    }
    return `https://tile.openstreetmap.org/${z}/${x}/${y}.png`;
  };

  // Calculate visible tiles
  const getVisibleTiles = () => {
    const zoom = Math.floor(zoomLevel);
    const centerTile = latLngToTile(mapCenter.lat, mapCenter.lng, zoom);
    const tiles: Array<{
      x: number;
      y: number;
      z: number;
      url: string;
      left: number;
      top: number;
    }> = [];
    
    // Get tiles in a 5x5 grid around center
    for (let dx = -2; dx <= 2; dx++) {
      for (let dy = -2; dy <= 2; dy++) {
        const x = centerTile.x + dx;
        const y = centerTile.y + dy;
        const n = Math.pow(2, zoom);
        
        if (x >= 0 && y >= 0 && x < n && y < n) {
          tiles.push({
            x,
            y,
            z: zoom,
            url: getTileUrl(x, y, zoom),
            left: dx * 256,
            top: dy * 256
          });
        }
      }
    }
    return tiles;
  };

  const tiles = getVisibleTiles();

  // Convert lat/lng to pixel position on map
  const latLngToPixel = (lat: number, lng: number) => {
    const zoom = Math.floor(zoomLevel);
    const centerTile = latLngToTile(mapCenter.lat, mapCenter.lng, zoom);
    const targetTile = latLngToTile(lat, lng, zoom);
    
    const pixelX = (targetTile.x - centerTile.x) * 256 + 256;
    const pixelY = (targetTile.y - centerTile.y) * 256 + 256;
    
    return { x: pixelX, y: pixelY };
  };

  const getZoneColor = (tipeZona: string): string => {
    switch (tipeZona) {
      case 'Urban Area': return '#f44336';
      case 'Coastal Area': return '#2196f3';
      case 'National Park': return '#4caf50';
      case 'Border Area': return '#9c27b0';
      case 'Natural Wonder': return '#ff9800';
      default: return '#757575';
    }
  };

  return (
    <div className="space-y-4">
      {/* Map Header Info */}
      <div className="bg-gradient-to-r from-emerald-50 to-blue-50 p-4 rounded-lg border border-emerald-200">
        <div className="flex items-center gap-2 mb-2">
          <MapPin className="h-5 w-5 text-emerald-600" />
          <h3 className="font-semibold text-emerald-800">
            {selectedZone 
              ? `${language === 'id' ? 'Peta Zona' : 'Zone Map'}: ${zonas.find(z => z.id_zona === selectedZone)?.nama_zona}`
              : (language === 'id' ? 'Peta Kawasan Wisata Merauke' : 'Merauke Tourism Area Map')
            }
          </h3>
        </div>
        <p className="text-sm text-emerald-700">
          {selectedZone 
            ? (language === 'id' 
                ? `Menampilkan ${filteredDestinations.length} destinasi dalam zona ${zonas.find(z => z.id_zona === selectedZone)?.nama_zona}. Klik destinasi untuk detail lokasi dan rute.`
                : `Showing ${filteredDestinations.length} destinations in ${zonas.find(z => z.id_zona === selectedZone)?.nama_zona} zone. Click destinations for location details and routes.`)
            : (language === 'id' 
                ? 'Peta interaktif menampilkan semua destinasi wisata di Merauke dengan koordinat GPS akurat. Pilih zona untuk fokus pada area tertentu.'
                : 'Interactive map showing all tourist destinations in Merauke with accurate GPS coordinates. Select a zone to focus on specific areas.')
          }
        </p>
      </div>
      {/* Map Container */}
      <div className="relative h-96 w-full rounded-lg overflow-hidden border bg-gray-200">
        {/* Map Controls */}
        <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
          <Button
            size="sm"
            variant="outline"
            className="bg-white/90 backdrop-blur-sm shadow-lg"
            onClick={() => setZoomLevel(Math.min(16, zoomLevel + 1))}
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="bg-white/90 backdrop-blur-sm shadow-lg"
            onClick={() => setZoomLevel(Math.max(8, zoomLevel - 1))}
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="bg-white/90 backdrop-blur-sm shadow-lg"
            onClick={() => {
              if (selectedZone) {
                const zoneCenter = ZONE_CENTERS[selectedZone as keyof typeof ZONE_CENTERS];
                if (zoneCenter) {
                  setMapCenter({ lat: zoneCenter.lat, lng: zoneCenter.lng });
                  setZoomLevel(zoneCenter.zoom);
                } else {
                  setMapCenter(MERAUKE_CENTER);
                  setZoomLevel(11);
                }
              } else {
                setMapCenter(MERAUKE_CENTER);
                setZoomLevel(11);
              }
            }}
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="bg-white/90 backdrop-blur-sm shadow-lg"
            onClick={() => setMapType(mapType === 'street' ? 'satellite' : 'street')}
          >
            <Layers className="h-4 w-4" />
          </Button>
        </div>

        {/* Real Map Tiles */}
        <div 
          ref={mapRef}
          className="relative w-full h-full overflow-hidden"
          style={{ 
            transform: `translate(${-128}px, ${-128}px)`
          }}
        >
          {tiles.map((tile, index) => (
            <img
              key={`${tile.x}-${tile.y}-${tile.z}`}
              src={tile.url}
              alt={`Map tile ${tile.x},${tile.y}`}
              className="absolute w-64 h-64 select-none"
              style={{
                left: tile.left + 128,
                top: tile.top + 128,
                imageRendering: 'pixelated'
              }}
              onError={(e) => {
                if (mapType === 'satellite') {
                  (e.target as HTMLImageElement).src = `https://tile.openstreetmap.org/${tile.z}/${tile.x}/${tile.y}.png`;
                }
              }}
            />
          ))}

          {/* Zone Boundaries and Overlays */}
          {selectedZone && (
            <div className="absolute inset-0 pointer-events-none">
              <svg className="w-full h-full">
                <defs>
                  <pattern id="zonePattern" patternUnits="userSpaceOnUse" width="30" height="30">
                    <rect width="30" height="30" fill="transparent"/>
                    <circle cx="15" cy="15" r="3" fill={getZoneColor(zonas.find(z => z.id_zona === selectedZone)?.tipe_zona || '')} fillOpacity="0.4"/>
                  </pattern>
                </defs>
                <rect 
                  width="100%" 
                  height="100%" 
                  fill="url(#zonePattern)"
                  opacity="0.3"
                />
                {/* Zone boundary circle */}
                <circle
                  cx="50%"
                  cy="50%"
                  r="120"
                  fill="none"
                  stroke={getZoneColor(zonas.find(z => z.id_zona === selectedZone)?.tipe_zona || '')}
                  strokeWidth="3"
                  strokeDasharray="10,5"
                  opacity="0.7"
                />
              </svg>
            </div>
          )}

          {/* Route Lines */}
          {routePoints.length > 0 && (
            <svg 
              className="absolute inset-0 pointer-events-none z-5"
              style={{ width: '512px', height: '400px' }}
            >
              {routePoints.map((point, index) => {
                if (index === 0) return null;
                
                const prevPoint = routePoints[index - 1];
                const currentPixel = latLngToPixel(point.lat, point.lng);
                const prevPixel = latLngToPixel(prevPoint.lat, prevPoint.lng);
                
                // Only draw if both points are visible
                if (currentPixel.x < -100 || currentPixel.x > 612 || 
                    currentPixel.y < -100 || currentPixel.y > 500 ||
                    prevPixel.x < -100 || prevPixel.x > 612 || 
                    prevPixel.y < -100 || prevPixel.y > 500) {
                  return null;
                }
                
                return (
                  <line 
                    key={index}
                    x1={prevPixel.x} 
                    y1={prevPixel.y} 
                    x2={currentPixel.x} 
                    y2={currentPixel.y}
                    stroke="#2196f3" 
                    strokeWidth="4" 
                    opacity="0.8"
                  />
                );
              })}
            </svg>
          )}

          {/* Merauke City Center Marker */}
          <div 
            className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
            style={{
              left: latLngToPixel(MERAUKE_CENTER.lat, MERAUKE_CENTER.lng).x,
              top: latLngToPixel(MERAUKE_CENTER.lat, MERAUKE_CENTER.lng).y
            }}
          >
            <div className="relative">
              <div className="w-10 h-10 bg-red-600 rounded-full border-3 border-white shadow-lg flex items-center justify-center animate-pulse">
                <MapIcon className="h-5 w-5 text-white" />
              </div>
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold whitespace-nowrap shadow-lg">
                {language === 'id' ? 'Pusat Kota Merauke' : 'Merauke City Center'}
              </div>
            </div>
          </div>

          {/* Destination Markers */}
          {filteredDestinations.map((destination, index) => {
            const coords = parseCoordinates(destination.lokasi_koordinat);
            const pixel = latLngToPixel(coords.lat, coords.lng);
            const isSelected = selectedDestination === destination.id_destinasi;
            const distance = calculateDistance(MERAUKE_CENTER.lat, MERAUKE_CENTER.lng, coords.lat, coords.lng);
            
            // Only show if within reasonable bounds
            if (pixel.x < -100 || pixel.x > 612 || pixel.y < -100 || pixel.y > 500) {
              return null;
            }
            
            return (
              <div 
                key={destination.id_destinasi}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer"
                style={{
                  left: pixel.x,
                  top: pixel.y
                }}
                onClick={() => handleDestinationClick(destination.id_destinasi)}
              >
                <div className={`relative transition-all duration-300 ${isSelected ? 'scale-125' : 'hover:scale-110'}`}>
                  {/* Enhanced map marker */}
                  <svg width="28" height="35" viewBox="0 0 28 35">
                    <defs>
                      <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                        <feDropShadow dx="2" dy="2" stdDeviation="2" floodOpacity="0.3"/>
                      </filter>
                    </defs>
                    <path
                      d="M14 0C6.3 0 0 6.3 0 14c0 14 14 21 14 21s14-7 14-21c0-7.7-6.3-14-14-14z"
                      fill={isSelected ? "#ff5722" : getZoneColor(zonas.find(z => z.id_zona === selectedZone)?.tipe_zona || '') || "#2196f3"}
                      stroke="white"
                      strokeWidth="2"
                      filter="url(#shadow)"
                    />
                    <circle cx="14" cy="14" r="8" fill="white" />
                    <text x="14" y="18" textAnchor="middle" fontSize="10" fontWeight="bold" fill={isSelected ? "#ff5722" : "#333"}>
                      {index + 1}
                    </text>
                  </svg>
                  
                  {/* Enhanced tooltip */}
                  {isSelected && (
                    <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-xs whitespace-nowrap shadow-xl z-20">
                      <div className="font-semibold">{destination.nama_destinasi}</div>
                      <div className="text-gray-300 text-xs">{Math.round(distance)} km dari pusat</div>
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                    </div>
                  )}
                  
                  {/* Pulse animation for selected marker */}
                  {isSelected && (
                    <div className="absolute inset-0 rounded-full animate-ping">
                      <svg width="28" height="35" viewBox="0 0 28 35">
                        <circle cx="14" cy="14" r="12" fill={getZoneColor(zonas.find(z => z.id_zona === selectedZone)?.tipe_zona || '')} opacity="0.3" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Enhanced Zone Info Overlay */}
        {selectedZone && (
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-xl border">
            <div className="text-sm">
              <div className="font-bold text-emerald-800 text-base mb-1">
                {zonas.find(z => z.id_zona === selectedZone)?.nama_zona}
              </div>
              <Badge 
                className="mb-2" 
                style={{ backgroundColor: getZoneColor(zonas.find(z => z.id_zona === selectedZone)?.tipe_zona || '') }}
              >
                {zonas.find(z => z.id_zona === selectedZone)?.tipe_zona}
              </Badge>
              <div className="text-gray-600 text-xs space-y-1">
                <div className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  <span>{filteredDestinations.length} {language === 'id' ? 'destinasi' : 'destinations'}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Layers className="h-3 w-3" />
                  <span>{zonas.find(z => z.id_zona === selectedZone)?.luas_zona.toLocaleString()} ha</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Selected Destination Info */}
        {selectedDestination && (
          <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-xl border max-w-xs">
            {(() => {
              const dest = destinasis.find(d => d.id_destinasi === selectedDestination);
              const coords = dest ? parseCoordinates(dest.lokasi_koordinat) : null;
              const distance = coords ? calculateDistance(MERAUKE_CENTER.lat, MERAUKE_CENTER.lng, coords.lat, coords.lng) : 0;
              const travelTime = distance / 40; // Assuming 40 km/h average speed
              
              return dest ? (
                <div className="text-sm">
                  <div className="font-bold text-emerald-800 text-base mb-2">
                    {dest.nama_destinasi}
                  </div>
                  <Badge variant="outline" className="mb-2">
                    {dest.kategori}
                  </Badge>
                  <div className="text-gray-600 text-xs space-y-2">
                    <p className="line-clamp-2">{dest.deskripsi}</p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1">
                        <Navigation className="h-3 w-3 text-blue-600" />
                        <span>{Math.round(distance)} km dari pusat</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-blue-600" />
                        <span>{travelTime < 1 ? `${Math.round(travelTime * 60)} menit` : `${travelTime.toFixed(1)} jam`}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-blue-600" />
                        <span className="text-xs">{dest.aksesibilitas}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null;
            })()}
          </div>
        )}

        {/* Map Info */}
        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-2 text-xs shadow-lg">
          <div>Zoom: {zoomLevel}</div>
          <div>Center: {mapCenter.lat.toFixed(3)}, {mapCenter.lng.toFixed(3)}</div>
          <div className="text-blue-600 font-medium">
            {mapType === 'street' ? 'Peta Jalan' : 'Satelit'}
          </div>
        </div>

        {/* Attribution */}
        <div className="absolute bottom-1 right-1 text-xs text-gray-600 bg-white/80 px-2 py-1 rounded">
          {mapType === 'street' ? '© OpenStreetMap' : '© Esri, DigitalGlobe'}
        </div>
      </div>

      {/* Route Details Panel */}
      {showRouteDetails && selectedRoute && (
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-blue-800">
                <Route className="h-5 w-5" />
                {language === 'id' ? 'Detail Rute Perjalanan' : 'Route Details'}
              </CardTitle>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setSelectedRoute(null);
                  setShowRouteDetails(false);
                  setRoutePoints([]);
                  if (selectedZone) {
                    const zoneCenter = ZONE_CENTERS[selectedZone as keyof typeof ZONE_CENTERS];
                    if (zoneCenter) {
                      setMapCenter({ lat: zoneCenter.lat, lng: zoneCenter.lng });
                      setZoomLevel(zoneCenter.zoom);
                    }
                  } else {
                    setMapCenter(MERAUKE_CENTER);
                    setZoomLevel(11);
                  }
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {(() => {
              const destination = destinasis.find(d => d.id_destinasi === selectedRoute);
              if (!destination) return null;
              
              const coords = parseCoordinates(destination.lokasi_koordinat);
              const distance = calculateDistance(MERAUKE_CENTER.lat, MERAUKE_CENTER.lng, coords.lat, coords.lng);
              const travelTime = distance / 40;
              
              return (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm text-blue-800">
                      {language === 'id' ? 'Destinasi' : 'Destination'}
                    </h4>
                    <p className="text-sm">{destination.nama_destinasi}</p>
                    <Badge variant="outline">{destination.kategori}</Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm text-blue-800">
                      {language === 'id' ? 'Jarak & Waktu' : 'Distance & Time'}
                    </h4>
                    <div className="text-sm space-y-1">
                      <div className="flex items-center gap-2">
                        <Navigation className="h-3 w-3 text-blue-600" />
                        <span>{Math.round(distance)} km</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-3 w-3 text-blue-600" />
                        <span>{travelTime < 1 ? `${Math.round(travelTime * 60)} menit` : `${travelTime.toFixed(1)} jam`}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Car className="h-3 w-3 text-blue-600" />
                        <span>{destination.aksesibilitas}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm text-blue-800">
                      {language === 'id' ? 'Koordinat' : 'Coordinates'}
                    </h4>
                    <div className="text-xs space-y-1">
                      <div>
                        <span className="font-medium">Start:</span> {MERAUKE_CENTER.lat.toFixed(4)}, {MERAUKE_CENTER.lng.toFixed(4)}
                      </div>
                      <div>
                        <span className="font-medium">End:</span> {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
            
            <div className="mt-4 pt-4 border-t border-blue-200">
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-1 bg-blue-600 rounded"></div>
                  <span>{language === 'id' ? 'Rute Perjalanan' : 'Travel Route'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapIcon className="h-4 w-4 text-red-600" />
                  <span>{language === 'id' ? 'Pusat Kota Merauke' : 'Merauke City Center'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-emerald-600 rounded-full"></div>
                  <span>{language === 'id' ? 'Destinasi' : 'Destination'}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Enhanced Destinations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDestinations.map((destination, index) => {
          const coords = parseCoordinates(destination.lokasi_koordinat);
          const distance = calculateDistance(MERAUKE_CENTER.lat, MERAUKE_CENTER.lng, coords.lat, coords.lng);
          const travelTime = distance / 40;
          
          return (
            <div 
              key={destination.id_destinasi}
              className={`p-4 rounded-lg border cursor-pointer transition-all duration-300 ${
                selectedDestination === destination.id_destinasi 
                  ? 'bg-blue-50 border-blue-500 shadow-lg ring-2 ring-blue-200' 
                  : 'bg-white hover:bg-gray-50 hover:shadow-md'
              }`}
            >
              <div className="flex items-start gap-3">
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-md"
                  style={{ backgroundColor: getZoneColor(zonas.find(z => z.id_zona === selectedZone)?.tipe_zona || '') || '#2196f3' }}
                >
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm mb-1">{destination.nama_destinasi}</h3>
                  <Badge variant="outline" className="text-xs mb-2">
                    {destination.kategori}
                  </Badge>
                  <p className="text-xs text-gray-600 line-clamp-2 mb-3">
                    {destination.deskripsi}
                  </p>
                  <div className="space-y-1 mb-3">
                    <div className="flex items-center text-xs text-gray-500">
                      <Navigation className="h-3 w-3 mr-1 text-blue-600" />
                      <span>{Math.round(distance)} km • {travelTime < 1 ? `${Math.round(travelTime * 60)} menit` : `${travelTime.toFixed(1)} jam`}</span>
                    </div>
                    <div className="flex items-center text-xs text-gray-500">
                      <MapPin className="h-3 w-3 mr-1 text-emerald-600" />
                      <span>{destination.aksesibilitas}</span>
                    </div>
                  </div>
                  
                  {/* Route Button */}
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 text-xs"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleShowRoute(destination.id_destinasi);
                      }}
                    >
                      <Route className="h-3 w-3 mr-1" />
                      {language === 'id' ? 'Lihat Rute' : 'View Route'}
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 text-xs bg-emerald-600 hover:bg-emerald-700"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDestinationClick(destination.id_destinasi);
                      }}
                    >
                      <MapPin className="h-3 w-3 mr-1" />
                      {language === 'id' ? 'Lokasi' : 'Location'}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredDestinations.length === 0 && selectedZone && (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <div className="text-gray-400 mb-2">
            <MapPin className="h-12 w-12 mx-auto" />
          </div>
          <p className="text-gray-500 text-lg font-medium mb-1">
            {language === 'id' 
              ? 'Tidak ada destinasi dalam zona ini' 
              : 'No destinations in this zone'}
          </p>
          <p className="text-gray-400 text-sm">
            {language === 'id' 
              ? 'Pilih zona lain untuk melihat destinasi wisata' 
              : 'Select another zone to view tourist destinations'}
          </p>
        </div>
      )}

      {!selectedZone && (
        <div className="text-center py-12 bg-gradient-to-br from-emerald-50 to-blue-50 rounded-lg">
          <div className="text-emerald-600 mb-4">
            <Layers className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-emerald-800 mb-2">
            {language === 'id' ? 'Jelajahi Zona Kawasan' : 'Explore Zone Areas'}
          </h3>
          <p className="text-gray-600 max-w-md mx-auto">
            {language === 'id' 
              ? 'Klik pada salah satu zona di atas untuk melihat destinasi wisata dan detail lokasi dalam zona tersebut'
              : 'Click on one of the zones above to view tourist destinations and location details within that zone'}
          </p>
        </div>
      )}
    </div>
  );
}