export interface Geofence {
    id: string;
    name: string;
    type: string;
    status: string;
    deviceCount: number;
    createdAt: string;
}

export interface GeofenceFormValues {
    name: string;
    type: 'GeoCircle' | 'GeoPolygon';
    radius?: number;
    coordinates: { lat: number; lng: number }[];
    deviceIds?: string[];
}
