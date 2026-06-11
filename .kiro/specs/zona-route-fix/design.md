# Design Document

## Overview

Perbaikan sistem routing pada komponen zona kawasan untuk menampilkan rute navigasi yang akurat dan responsif ketika pengguna mengklik tombol "Lihat Rute" pada destinasi wisata. Sistem ini akan meningkatkan pengalaman pengguna dalam merencanakan perjalanan wisata di Merauke.

## Architecture

Sistem menggunakan arsitektur komponen React dengan pola state management lokal dan integrasi dengan layanan peta eksternal. Komponen utama yang terlibat:

- **RealZoneMap**: Komponen peta utama dengan tile rendering dan marker management
- **QGISZoneMap**: Komponen peta alternatif dengan style QGIS
- **Route Service**: Layanan untuk menghitung dan menampilkan rute
- **Mock Data**: Data destinasi dan zona dengan koordinat GPS

## Components and Interfaces

### Route Display Interface
```typescript
interface RouteDisplayProps {
  startPoint: { lat: number; lng: number };
  endPoint: { lat: number; lng: number };
  routePoints: Array<{ lat: number; lng: number }>;
  distance: number;
  estimatedTime: number;
  transportMode: 'car' | 'walking' | 'motorcycle';
}
```

### Navigation Service Interface
```typescript
interface NavigationService {
  calculateRoute(start: Coordinates, end: Coordinates): Promise<RouteResult>;
  generateRoutePoints(start: Coordinates, end: Coordinates): Array<Coordinates>;
  calculateDistance(start: Coordinates, end: Coordinates): number;
  estimateTravelTime(distance: number, mode: TransportMode): number;
}
```

### Zone Map Interface
```typescript
interface ZoneMapProps {
  selectedZone?: string | null;
  onDestinationSelect?: (destinationId: string) => void;
  onRouteDisplay?: (routeData: RouteDisplayProps) => void;
}
```

## Data Models

### Coordinate Model
```typescript
interface Coordinates {
  lat: number;
  lng: number;
}
```

### Route Result Model
```typescript
interface RouteResult {
  points: Array<Coordinates>;
  distance: number;
  duration: number;
  instructions: Array<string>;
  success: boolean;
  error?: string;
}
```

### Destination Model (Extended)
```typescript
interface Destinasi {
  id_destinasi: string;
  nama_destinasi: string;
  kategori: string;
  deskripsi: string;
  lokasi_koordinat: string;
  luas_area: number;
  aksesibilitas: string;
  foto: string;
  // Extended for routing
  parsedCoordinates?: Coordinates;
  routeAccessible?: boolean;
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Route Display Activation
*For any* valid destination with GPS coordinates, when the "Lihat Rute" button is clicked, the system should display a route from Merauke center to that destination
**Validates: Requirements 1.1**

### Property 2: Route Information Completeness
*For any* displayed route, the route information should include distance, estimated travel time, and transportation mode details
**Validates: Requirements 1.2**

### Property 3: Coordinate Validation
*For any* destination in the zona system, the GPS coordinates should be valid and accessible by the navigation service
**Validates: Requirements 1.3**

### Property 4: Route Detail Display
*For any* calculated route, the system should display comprehensive travel information including mode of transport and accessibility details
**Validates: Requirements 1.4**

### Property 5: Marker Coordinate Accuracy
*For any* destination marker displayed on the map, the marker position should accurately reflect the parsed GPS coordinates
**Validates: Requirements 2.1**

### Property 6: Map Interaction Responsiveness
*For any* user interaction with map elements (zoom, pan, marker click), the system should provide immediate visual feedback
**Validates: Requirements 2.3**

### Property 7: Single Route Display
*For any* multiple destination selection scenario, only the route to the most recently selected destination should be displayed
**Validates: Requirements 2.4**

### Property 8: Loading State Display
*For any* route calculation in progress, the system should display a clear loading indicator until the route is ready
**Validates: Requirements 2.5**

### Property 9: Navigation Service Integration
*For any* zona component initialization, the navigation service should successfully connect to the map service without errors
**Validates: Requirements 3.1**

### Property 10: Coordinate Data Validation
*For any* destination data loading, the system should validate that all GPS coordinates are complete and properly formatted
**Validates: Requirements 3.2**

### Property 11: Graceful Error Handling
*For any* route calculation error, the navigation service should handle the error gracefully without crashing the application
**Validates: Requirements 3.3**

### Property 12: Route Cleanup on Zone Change
*For any* zone transition, the system should properly clear previous route displays before showing new zone content
**Validates: Requirements 3.4**

## Error Handling

### Coordinate Parsing Errors
- Validate coordinate string format before parsing
- Provide fallback coordinates for invalid data
- Display user-friendly error messages for coordinate issues

### Route Calculation Failures
- Implement retry mechanism for failed route requests
- Provide alternative route suggestions when primary route fails
- Graceful degradation to straight-line distance when routing service unavailable

### Map Service Integration Errors
- Handle tile loading failures with fallback tile sources
- Manage network connectivity issues with offline mode indicators
- Implement timeout handling for slow map service responses

### State Management Errors
- Prevent memory leaks from route state accumulation
- Handle concurrent route requests properly
- Manage component unmounting during active route calculations

## Testing Strategy

### Unit Testing Approach
Unit tests will focus on:
- Coordinate parsing and validation functions
- Distance calculation algorithms
- Route point generation logic
- Error handling for invalid inputs
- Component state management during route operations

### Property-Based Testing Approach
Property-based tests will use **fast-check** library for JavaScript/TypeScript with minimum 100 iterations per test. Each property-based test will be tagged with comments referencing the design document properties.

Key property test areas:
- Route calculation consistency across different coordinate inputs
- Coordinate validation for various string formats
- Distance calculation accuracy for geographic coordinates
- Route display state management across component lifecycle
- Error handling behavior for edge cases

### Integration Testing
- End-to-end route display workflow testing
- Map service integration validation
- Cross-component communication testing
- Performance testing under various data loads

### Test Configuration
- Property-based tests: minimum 100 iterations using fast-check
- Each test tagged with format: **Feature: zona-route-fix, Property {number}: {property_text}**
- Unit tests for specific examples and edge cases
- Integration tests for component interaction validation