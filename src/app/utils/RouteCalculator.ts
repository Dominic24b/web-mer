// RouteCalculator utility for Wasur National Park routing system

export interface Coordinate {
  lat: number;
  lng: number;
}

export interface RouteData {
  routeId: string;
  destinationId: string;
  startPoint: Coordinate;
  endPoint: Coordinate;
  waypoints: Coordinate[];
  totalDistance: number;
  estimatedDuration: number;
  transportMode: 'walking' | 'driving' | 'boat';
  difficulty: 'easy' | 'moderate' | 'difficult';
  accessibility: string;
  warnings?: string[];
}

export interface RouteCalculationOptions {
  transportMode?: 'walking' | 'driving' | 'boat';
  avoidDifficultTerrain?: boolean;
  maxDistance?: number;
}

export class RouteCalculator {
  // Merauke region bounds for validation
  private static readonly MERAUKE_BOUNDS = {
    minLat: -9.0,
    maxLat: -8.0,
    minLng: 140.0,
    maxLng: 141.0
  };

  // Average speeds for different transport modes (km/h)
  private static readonly TRANSPORT_SPEEDS = {
    walking: 4,
    driving: 40,
    boat: 15
  };

  /**
   * Validates if coordinates are within Merauke region bounds
   */
  static validateCoordinates(coord: Coordinate): boolean {
    return (
      coord.lat >= this.MERAUKE_BOUNDS.minLat &&
      coord.lat <= this.MERAUKE_BOUNDS.maxLat &&
      coord.lng >= this.MERAUKE_BOUNDS.minLng &&
      coord.lng <= this.MERAUKE_BOUNDS.maxLng &&
      !isNaN(coord.lat) &&
      !isNaN(coord.lng) &&
      isFinite(coord.lat) &&
      isFinite(coord.lng)
    );
  }

  /**
   * Calculates the distance between two coordinates using Haversine formula
   */
  static calculateDistance(start: Coordinate, end: Coordinate): number {
    if (!this.validateCoordinates(start) || !this.validateCoordinates(end)) {
      throw new Error('Invalid coordinates provided');
    }

    const R = 6371; // Earth's radius in kilometers
    const dLat = this.toRadians(end.lat - start.lat);
    const dLng = this.toRadians(end.lng - start.lng);
    
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(start.lat)) * Math.cos(this.toRadians(end.lat)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;

    return Math.round(distance * 100) / 100; // Round to 2 decimal places
  }

  /**
   * Estimates travel time based on distance and transport mode
   */
  static calculateTravelTime(distance: number, transportMode: 'walking' | 'driving' | 'boat'): number {
    if (distance <= 0) {
      return 0;
    }

    const speed = this.TRANSPORT_SPEEDS[transportMode];
    const timeInHours = distance / speed;
    
    // Round to nearest 5 minutes (0.083 hours)
    return Math.round(timeInHours * 12) / 12;
  }

  /**
   * Generates intermediate waypoints for route visualization
   */
  static generateRoutePoints(start: Coordinate, end: Coordinate, numPoints: number = 20): Coordinate[] {
    if (!this.validateCoordinates(start) || !this.validateCoordinates(end)) {
      throw new Error('Invalid coordinates for route generation');
    }

    if (numPoints < 2) {
      return [start, end];
    }

    const points: Coordinate[] = [];
    
    for (let i = 0; i <= numPoints; i++) {
      const ratio = i / numPoints;
      
      // Simple linear interpolation
      const lat = start.lat + (end.lat - start.lat) * ratio;
      const lng = start.lng + (end.lng - start.lng) * ratio;
      
      // Add slight curve for more natural route appearance
      const curveFactor = Math.sin(ratio * Math.PI) * 0.001;
      
      points.push({
        lat: lat + curveFactor,
        lng: lng + curveFactor
      });
    }
    
    return points;
  }

  /**
   * Determines the best transport mode based on distance and terrain
   */
  static recommendTransportMode(distance: number, accessibility: string): 'walking' | 'driving' | 'boat' {
    // Check if water access is required
    if (accessibility.toLowerCase().includes('perahu') || accessibility.toLowerCase().includes('boat')) {
      return 'boat';
    }

    // For short distances or difficult terrain, recommend walking
    if (distance <= 2 || accessibility.toLowerCase().includes('trekking')) {
      return 'walking';
    }

    // For longer distances with road access, recommend driving
    return 'driving';
  }

  /**
   * Assesses route difficulty based on distance and accessibility
   */
  static assessRouteDifficulty(distance: number, accessibility: string): 'easy' | 'moderate' | 'difficult' {
    const accessLower = accessibility.toLowerCase();
    
    // Check for difficult terrain indicators
    if (accessLower.includes('4wd') || accessLower.includes('trekking') || accessLower.includes('pemandu')) {
      return 'difficult';
    }

    // Check for moderate difficulty
    if (distance > 10 || accessLower.includes('desa') || accessLower.includes('village')) {
      return 'moderate';
    }

    // Easy access
    return 'easy';
  }

  /**
   * Generates route warnings based on conditions
   */
  static generateRouteWarnings(
    distance: number, 
    accessibility: string, 
    transportMode: 'walking' | 'driving' | 'boat'
  ): string[] {
    const warnings: string[] = [];
    const accessLower = accessibility.toLowerCase();

    // Distance-based warnings
    if (distance > 50) {
      warnings.push('Perjalanan jauh, pastikan kendaraan dalam kondisi baik');
    }

    // Terrain-based warnings
    if (accessLower.includes('4wd')) {
      warnings.push('Memerlukan kendaraan 4WD, jalan sulit dilalui');
    }

    if (accessLower.includes('trekking') || accessLower.includes('pemandu')) {
      warnings.push('Memerlukan pemandu lokal dan persiapan trekking');
    }

    if (accessLower.includes('perahu') || accessLower.includes('boat')) {
      warnings.push('Akses melalui perahu, periksa kondisi cuaca');
    }

    // Transport mode specific warnings
    if (transportMode === 'walking' && distance > 5) {
      warnings.push('Perjalanan jalan kaki cukup jauh, bawa air dan makanan');
    }

    if (transportMode === 'boat') {
      warnings.push('Pastikan kondisi cuaca baik untuk perjalanan laut');
    }

    return warnings;
  }

  /**
   * Main method to calculate complete route information
   */
  static calculateRoute(
    destinationId: string,
    startPoint: Coordinate,
    endPoint: Coordinate,
    accessibility: string,
    options: RouteCalculationOptions = {}
  ): RouteData {
    // Validate inputs
    if (!this.validateCoordinates(startPoint) || !this.validateCoordinates(endPoint)) {
      throw new Error('Invalid coordinates provided for route calculation');
    }

    // Calculate basic route metrics
    const distance = this.calculateDistance(startPoint, endPoint);
    const transportMode = options.transportMode || this.recommendTransportMode(distance, accessibility);
    const travelTime = this.calculateTravelTime(distance, transportMode);
    const difficulty = this.assessRouteDifficulty(distance, accessibility);
    const waypoints = this.generateRoutePoints(startPoint, endPoint);
    const warnings = this.generateRouteWarnings(distance, accessibility, transportMode);

    // Check distance limits if specified
    if (options.maxDistance && distance > options.maxDistance) {
      warnings.push(`Jarak melebihi batas maksimum ${options.maxDistance} km`);
    }

    return {
      routeId: `route_${destinationId}_${Date.now()}`,
      destinationId,
      startPoint,
      endPoint,
      waypoints,
      totalDistance: distance,
      estimatedDuration: travelTime,
      transportMode,
      difficulty,
      accessibility,
      warnings: warnings.length > 0 ? warnings : undefined
    };
  }

  /**
   * Utility method to convert degrees to radians
   */
  private static toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }

  /**
   * Formats distance for display
   */
  static formatDistance(distance: number): string {
    if (distance < 1) {
      return `${Math.round(distance * 1000)} m`;
    }
    return `${distance.toFixed(1)} km`;
  }

  /**
   * Formats travel time for display
   */
  static formatTravelTime(hours: number, language: 'id' | 'en' = 'id'): string {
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
  }
}