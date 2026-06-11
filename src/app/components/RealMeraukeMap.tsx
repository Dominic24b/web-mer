import React, { useState, useEffect, useRef } from 'react';
import { destinasis } from '../data/mockData';
import { useLanguage } from '../contexts/LanguageContext';
import { MapPin, Navigation, Clock, ZoomIn, ZoomOut, RotateCcw, Layers, Route, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

// Merauke coordinates (actual location)
const MERAUKE_CENTER = {
  lat: -8.4833,
  lng: 140.4167
};

// Parse coordinate string to lat/lng
const parseCoordinates = (coordString: string): { lat: number; lng: number } => {
  const parts = coordString.split(', ');
  const lat = parseFloat(parts[0].replace('°S', '')) * -1;
  const lng = parseFloat(parts[1].replace('°E', ''));
  return { lat, lng };
};

// Calculate distance using Haversine formula
const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};

// Convert lat/lng to tile coordinates
const latLngToTile = (lat: number, lng: number, zoom: number) => {
  const latRad = lat * Math.PI / 180;
  const n = Math.pow(2, zoom);
  const x = Math.floor((lng + 180) / 360 * n);
  const y = Math.floor((1 - Math.asinh(Math.tan(latRad)) / Math.PI) / 2 * n);
  return { x, y };
};

// Convert tile coordinates to lat/lng
const tileToLatLng = (x: number, y: number, zoom: number) => {
  const n = Math.pow(2, zoom);
  const lng = x / n * 360 - 180;
  const latRad = Math.atan(Math.sinh(Math.PI * (1 - 2 * y / n)));
  const lat = latRad * 180 / Math.PI;
  return { lat, lng };
};

interface RouteInfo {
  destination: string;
  distance: number;
  travelTime: string;
  coordinates: { lat: number; lng: number };
}

export function RealMeraukeMap() {
  const { language } = useLanguage();
  const [selectedRoute, setSelectedRoute] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState(12);
  const [mapCenter, setMapCenter] = useState(MERAUKE_CENTER);
  const [mapType, setMapType] = useState<'street' | 'satellite'>('street');
  const [showRouteDetails, setShowRouteDetails] = useState(false);
  const [routePoints, setRoutePoints] = useState<Array<{lat: number, lng: number}>>([]);
  const mapRef = useRef<HTMLDivElement>(null);

  // Calculate routes
  const routes: RouteInfo[] = destinasis.map((dest) => {
    const coords = parseCoordinates(dest.lokasi_koordinat);
    const distance = calculateDistance(MERAUKE_CENTER.lat, MERAUKE_CENTER.lng, coords.lat, coords.lng);
    const hours = distance / 40;
    const travelTime = hours < 1 ? `${Math.round(hours * 60)} menit` : `${hours.toFixed(1)} jam`;
    
    return {
      destination: dest.nama_destinasi,
      distance: Math.round(distance),
      travelTime,
      coordinates: coords
    };
  });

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

  // Generate simple route points between two coordinates
  const generateRoutePoints = (start: {lat: number, lng: number}, end: {lat: number, lng: number}): Array<{lat: number, lng: number}> => {
    const points: Array<{lat: number, lng: number}> = [];
    const steps = 20; // Number of intermediate points
    
    for (let i = 0; i <= steps; i++) {
      const ratio = i / steps;
      const lat = start.lat + (end.lat - start.lat) * ratio;
      const lng = start.lng + (end.lng - start.lng) * ratio;
      points.push({ lat, lng });
    }
    
    return points;
  };

  // Handle route selection
  const handleRouteSelect = (index: number) => {
    if (selectedRoute === index) {
      setSelectedRoute(null);
      setShowRouteDetails(false);
      setRoutePoints([]);
    } else {
      setSelectedRoute(index);
      setShowRouteDetails(true);
      
      // Generate route points
      const destination = routes[index];
      const points = generateRoutePoints(MERAUKE_CENTER, destination.coordinates);
      setRoutePoints(points);
      
      // Auto-zoom to show both points
      const bounds = {
        minLat: Math.min(MERAUKE_CENTER.lat, destination.coordinates.lat) - 0.01,
        maxLat: Math.max(MERAUKE_CENTER.lat, destination.coordinates.lat) + 0.01,
        minLng: Math.min(MERAUKE_CENTER.lng, destination.coordinates.lng) - 0.01,
        maxLng: Math.max(MERAUKE_CENTER.lng, destination.coordinates.lng) + 0.01
      };
      
      const centerLat = (bounds.minLat + bounds.maxLat) / 2;
      const centerLng = (bounds.minLng + bounds.maxLng) / 2;
      
      setMapCenter({ lat: centerLat, lng: centerLng });
      setZoomLevel(11);
    }
  };

  const tiles = getVisibleTiles();

  // Convert lat/lng to pixel position on map
  const latLngToPixel = (lat: number, lng: number) => {
    const zoom = Math.floor(zoomLevel);
    const centerTile = latLngToTile(mapCenter.lat, mapCenter.lng, zoom);
    const targetTile = latLngToTile(lat, lng, zoom);
    
    const pixelX = (targetTile.x - centerTile.x) * 256 + 256; // Center offset
    const pixelY = (targetTile.y - centerTile.y) * 256 + 256; // Center offset
    
    return { x: pixelX, y: pixelY };
  };

  return (
    <div className="space-y-4">
      {/* Map Info Header */}
      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
        <div className="flex items-center gap-2 mb-2">
          <MapPin className="h-5 w-5 text-blue-600" />
          <h3 className="font-semibold text-blue-800">
            {language === 'id' ? 'Peta Nyata Kota Merauke' : 'Real Merauke City Map'}
          </h3>
        </div>
        <p className="text-sm text-blue-700">
          {language === 'id' 
            ? 'Peta menggunakan data OpenStreetMap dan citra satelit untuk menampilkan lokasi sebenarnya di Merauke, Papua Selatan. Klik destinasi untuk melihat rute otomatis.'
            : 'Map uses OpenStreetMap data and satellite imagery to show actual locations in Merauke, South Papua. Click destinations to view automatic routes.'}
        </p>
      </div>

      {/* Route Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
        {routes.map((route, index) => (
          <div
            key={index}
            className={`p-3 rounded-lg border cursor-pointer transition-all ${
              selectedRoute === index 
                ? 'bg-blue-50 border-blue-500 shadow-md' 
                : 'bg-white hover:bg-gray-50'
            }`}
            onClick={() => handleRouteSelect(index)}
          >
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold bg-blue-600">
                {index + 1}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-sm truncate">{route.destination}</h3>
                <div className="flex items-center gap-4 mt-1 text-xs text-gray-600">
                  <div className="flex items-center gap-1">
                    <Navigation className="h-3 w-3" />
                    <span>{route.distance} km</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{route.travelTime}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Map Container */}
      <div className="relative h-96 w-full rounded-lg overflow-hidden border bg-gray-200">
        {/* Map Controls */}
        <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
          <Button
            size="sm"
            variant="outline"
            className="bg-white/90 backdrop-blur-sm shadow-lg"
            onClick={() => setZoomLevel(Math.min(18, zoomLevel + 1))}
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
              setMapCenter(MERAUKE_CENTER);
              setZoomLevel(12);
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
            transform: `translate(${-128}px, ${-128}px)` // Center the tiles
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
                // Fallback to OpenStreetMap if satellite fails
                if (mapType === 'satellite') {
                  (e.target as HTMLImageElement).src = `https://tile.openstreetmap.org/${tile.z}/${tile.x}/${tile.y}.png`;
                }
              }}
            />
          ))}

          {/* Merauke City Marker */}
          <div 
            className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
            style={{
              left: '50%',
              top: '50%'
            }}
          >
            <div className="relative">
              <div className="w-8 h-8 bg-red-600 rounded-full border-3 border-white shadow-lg flex items-center justify-center animate-pulse">
                <MapPin className="h-4 w-4 text-white" />
              </div>
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold whitespace-nowrap shadow-lg">
                Kota Merauke
              </div>
            </div>
          </div>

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

          {/* Destination Markers */}
          {routes.map((route, index) => {
            const pixel = latLngToPixel(route.coordinates.lat, route.coordinates.lng);
            const isSelected = selectedRoute === index;
            
            // Only show if within reasonable bounds
            if (pixel.x < -100 || pixel.x > 612 || pixel.y < -100 || pixel.y > 500) {
              return null;
            }
            
            return (
              <div key={index}>
                {/* Route Line */}
                {isSelected && (
                  <svg 
                    className="absolute inset-0 pointer-events-none z-5"
                    style={{ width: '512px', height: '400px' }}
                  >
                    <line 
                      x1="256" 
                      y1="200" 
                      x2={pixel.x} 
                      y2={pixel.y}
                      stroke="#2196f3" 
                      strokeWidth="3" 
                      strokeDasharray="8,4"
                      opacity="0.8"
                    />
                  </svg>
                )}
                
                {/* Destination Marker */}
                <div 
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer"
                  style={{
                    left: pixel.x,
                    top: pixel.y
                  }}
                  onClick={() => handleRouteSelect(index)}
                >
                  <div className={`relative transition-all ${isSelected ? 'scale-125' : 'hover:scale-110'}`}>
                    <div className={`w-6 h-6 rounded-full border-2 border-white shadow-lg flex items-center justify-center ${
                      isSelected ? 'bg-green-600' : 'bg-blue-600'
                    }`}>
                      <span className="text-white text-xs font-bold">{index + 1}</span>
                    </div>
                    {isSelected && (
                      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-2 py-1 rounded text-xs font-semibold whitespace-nowrap shadow-lg">
                        {route.destination.split(' ').slice(0, 2).join(' ')}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Map Info */}
        <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 text-xs shadow-lg">
          <div className="font-semibold">Zoom: {zoomLevel}</div>
          <div>Lat: {mapCenter.lat.toFixed(4)}</div>
          <div>Lng: {mapCenter.lng.toFixed(4)}</div>
          <div className="text-blue-600 font-medium">
            {mapType === 'street' ? 'Peta Jalan' : 'Satelit'}
          </div>
        </div>

        {/* Selected Route Info */}
        {selectedRoute !== null && (
          <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
            <div className="text-sm">
              <div className="font-semibold text-blue-800">
                {routes[selectedRoute].destination}
              </div>
              <div className="text-gray-600 text-xs mt-1">
                📍 {routes[selectedRoute].distance} km • ⏱️ {routes[selectedRoute].travelTime}
              </div>
              <div className="text-gray-500 text-xs mt-1">
                {routes[selectedRoute].coordinates.lat.toFixed(4)}, {routes[selectedRoute].coordinates.lng.toFixed(4)}
              </div>
            </div>
          </div>
        )}

        {/* Attribution */}
        <div className="absolute bottom-1 right-1 text-xs text-gray-600 bg-white/80 px-2 py-1 rounded">
          {mapType === 'street' ? '© OpenStreetMap' : '© Esri, DigitalGlobe'}
        </div>
      </div>

      {/* Route Details Panel */}
      {showRouteDetails && selectedRoute !== null && (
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
                  setMapCenter(MERAUKE_CENTER);
                  setZoomLevel(12);
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-sm text-blue-800">
                  {language === 'id' ? 'Destinasi' : 'Destination'}
                </h4>
                <p className="text-sm">{routes[selectedRoute].destination}</p>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-semibold text-sm text-blue-800">
                  {language === 'id' ? 'Jarak & Waktu' : 'Distance & Time'}
                </h4>
                <div className="text-sm space-y-1">
                  <div className="flex items-center gap-2">
                    <Navigation className="h-3 w-3 text-blue-600" />
                    <span>{routes[selectedRoute].distance} km</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-3 w-3 text-blue-600" />
                    <span>{routes[selectedRoute].travelTime}</span>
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
                    <span className="font-medium">End:</span> {routes[selectedRoute].coordinates.lat.toFixed(4)}, {routes[selectedRoute].coordinates.lng.toFixed(4)}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-blue-200">
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-1 bg-blue-600 rounded"></div>
                  <span>{language === 'id' ? 'Rute Perjalanan' : 'Travel Route'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-red-600" />
                  <span>{language === 'id' ? 'Kota Merauke' : 'Merauke City'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-600 rounded-full"></div>
                  <span>{language === 'id' ? 'Destinasi' : 'Destination'}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Legend */}
      <div className="bg-white p-4 rounded-lg border">
        <h3 className="font-semibold mb-3 text-sm">
          {language === 'id' ? 'Keterangan Peta' : 'Map Legend'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-600 rounded-full border border-white"></div>
              <span>{language === 'id' ? 'Kota Merauke (Pusat)' : 'Merauke City (Center)'}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-600 rounded-full border border-white"></div>
              <span>{language === 'id' ? 'Destinasi Wisata' : 'Tourist Destinations'}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-600 rounded-full border border-white"></div>
              <span>{language === 'id' ? 'Destinasi Terpilih' : 'Selected Destination'}</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-0.5 bg-blue-600" style={{ borderStyle: 'dashed' }}></div>
              <span>{language === 'id' ? 'Rute Perjalanan' : 'Travel Route'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-gray-600" />
              <span>{language === 'id' ? 'Ganti Tampilan Peta' : 'Switch Map View'}</span>
            </div>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t text-xs text-gray-500">
          {language === 'id' 
            ? 'Peta menggunakan tile OpenStreetMap dan citra satelit Esri dengan koordinat GPS yang akurat. Klik tombol layer untuk beralih antara peta jalan dan satelit.' 
            : 'Map uses OpenStreetMap tiles and Esri satellite imagery with accurate GPS coordinates. Click layer button to switch between street and satellite view.'}
        </div>
      </div>
    </div>
  );
}