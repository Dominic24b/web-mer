import React from 'react';
import { 
  Route, 
  Navigation, 
  Clock, 
  Car, 
  MapPin, 
  AlertTriangle, 
  X,
  Footprints,
  Ship
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { RouteData } from '../../utils/RouteCalculator';
import { useLanguage } from '../../contexts/LanguageContext';

interface RouteDisplayProps {
  route: RouteData;
  onClose: () => void;
  destinationName: string;
}

export function RouteDisplay({ route, onClose, destinationName }: RouteDisplayProps) {
  const { language } = useLanguage();

  const getTransportIcon = (mode: string) => {
    switch (mode) {
      case 'walking':
        return <Footprints className="h-4 w-4" />;
      case 'boat':
        return <Ship className="h-4 w-4" />;
      default:
        return <Car className="h-4 w-4" />;
    }
  };

  const getTransportLabel = (mode: string) => {
    const labels = {
      id: {
        walking: 'Jalan Kaki',
        driving: 'Berkendara',
        boat: 'Perahu'
      },
      en: {
        walking: 'Walking',
        driving: 'Driving',
        boat: 'Boat'
      }
    };
    return labels[language][mode as keyof typeof labels.id] || mode;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'moderate':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'difficult':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    const labels = {
      id: {
        easy: 'Mudah',
        moderate: 'Sedang',
        difficult: 'Sulit'
      },
      en: {
        easy: 'Easy',
        moderate: 'Moderate',
        difficult: 'Difficult'
      }
    };
    return labels[language][difficulty as keyof typeof labels.id] || difficulty;
  };

  const formatDistance = (distance: number) => {
    if (distance < 1) {
      return `${Math.round(distance * 1000)} m`;
    }
    return `${distance.toFixed(1)} km`;
  };

  const formatTravelTime = (hours: number) => {
    if (hours < 1) {
      const minutes = Math.round(hours * 60);
      return language === 'id' ? `${minutes} menit` : `${minutes} minutes`;
    }
    
    const wholeHours = Math.floor(hours);
    const minutes = Math.round((hours - wholeHours) * 60);
    
    if (minutes === 0) {
      return language === 'id' ? `${wholeHours} jam` : `${wholeHours} hour${wholeHours > 1 ? 's' : ''}`;
    }
    
    return language === 'id' 
      ? `${wholeHours} jam ${minutes} menit`
      : `${wholeHours}h ${minutes}m`;
  };

  return (
    <Card className="border-blue-200 bg-blue-50/80 backdrop-blur-sm shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-blue-800">
            <Route className="h-5 w-5" />
            {language === 'id' ? 'Detail Rute Perjalanan' : 'Route Details'}
          </CardTitle>
          <Button
            size="sm"
            variant="ghost"
            onClick={onClose}
            className="text-blue-600 hover:text-blue-800 hover:bg-blue-100"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Destination Info */}
        <div className="bg-white/60 rounded-lg p-4">
          <h4 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            {language === 'id' ? 'Destinasi' : 'Destination'}
          </h4>
          <p className="text-blue-800 font-medium">{destinationName}</p>
          <p className="text-sm text-blue-600 mt-1">{route.accessibility}</p>
        </div>

        {/* Route Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Distance */}
          <div className="bg-white/60 rounded-lg p-3 text-center">
            <div className="flex items-center justify-center mb-2">
              <Navigation className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-lg font-bold text-blue-900">
              {formatDistance(route.totalDistance)}
            </div>
            <div className="text-xs text-blue-600">
              {language === 'id' ? 'Jarak' : 'Distance'}
            </div>
          </div>

          {/* Travel Time */}
          <div className="bg-white/60 rounded-lg p-3 text-center">
            <div className="flex items-center justify-center mb-2">
              <Clock className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-lg font-bold text-blue-900">
              {formatTravelTime(route.estimatedDuration)}
            </div>
            <div className="text-xs text-blue-600">
              {language === 'id' ? 'Waktu Tempuh' : 'Travel Time'}
            </div>
          </div>

          {/* Transport Mode */}
          <div className="bg-white/60 rounded-lg p-3 text-center">
            <div className="flex items-center justify-center mb-2 text-blue-600">
              {getTransportIcon(route.transportMode)}
            </div>
            <div className="text-sm font-medium text-blue-900">
              {getTransportLabel(route.transportMode)}
            </div>
            <div className="text-xs text-blue-600">
              {language === 'id' ? 'Transportasi' : 'Transport'}
            </div>
          </div>
        </div>

        {/* Route Difficulty */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-blue-800">
            {language === 'id' ? 'Tingkat Kesulitan:' : 'Difficulty Level:'}
          </span>
          <Badge className={getDifficultyColor(route.difficulty)}>
            {getDifficultyLabel(route.difficulty)}
          </Badge>
        </div>

        {/* Coordinates */}
        <div className="bg-white/60 rounded-lg p-3">
          <h5 className="font-medium text-blue-900 mb-2 text-sm">
            {language === 'id' ? 'Koordinat' : 'Coordinates'}
          </h5>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="font-medium text-blue-700">
                {language === 'id' ? 'Titik Awal:' : 'Start Point:'}
              </span>
              <div className="text-blue-600">
                {route.startPoint.lat.toFixed(4)}, {route.startPoint.lng.toFixed(4)}
              </div>
            </div>
            <div>
              <span className="font-medium text-blue-700">
                {language === 'id' ? 'Tujuan:' : 'Destination:'}
              </span>
              <div className="text-blue-600">
                {route.endPoint.lat.toFixed(4)}, {route.endPoint.lng.toFixed(4)}
              </div>
            </div>
          </div>
        </div>

        {/* Warnings */}
        {route.warnings && route.warnings.length > 0 && (
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
            <h5 className="font-medium text-orange-800 mb-2 flex items-center gap-2 text-sm">
              <AlertTriangle className="h-4 w-4" />
              {language === 'id' ? 'Peringatan Perjalanan' : 'Travel Warnings'}
            </h5>
            <ul className="space-y-1">
              {route.warnings.map((warning, index) => (
                <li key={index} className="text-sm text-orange-700 flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>{warning}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Route Legend */}
        <div className="bg-white/60 rounded-lg p-3">
          <h5 className="font-medium text-blue-900 mb-3 text-sm">
            {language === 'id' ? 'Keterangan Peta' : 'Map Legend'}
          </h5>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-blue-600 rounded"></div>
              <span className="text-blue-700">
                {language === 'id' ? 'Rute Perjalanan' : 'Travel Route'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-600 rounded-full"></div>
              <span className="text-blue-700">
                {language === 'id' ? 'Titik Awal' : 'Start Point'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-emerald-600 rounded-full"></div>
              <span className="text-blue-700">
                {language === 'id' ? 'Destinasi' : 'Destination'}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 text-blue-700 border-blue-300 hover:bg-blue-50"
            onClick={() => {
              // Copy coordinates to clipboard
              const coords = `${route.endPoint.lat}, ${route.endPoint.lng}`;
              navigator.clipboard.writeText(coords);
            }}
          >
            <MapPin className="h-3 w-3 mr-1" />
            {language === 'id' ? 'Salin Koordinat' : 'Copy Coordinates'}
          </Button>
          <Button
            size="sm"
            className="flex-1 bg-blue-600 hover:bg-blue-700"
            onClick={onClose}
          >
            {language === 'id' ? 'Tutup' : 'Close'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}