export interface Device {
    deviceId: string;
    createdAt: string;
}

export interface DeviceDetail {
    deviceId: string;
    createdAt: string;
    location: { lat: number; lng: number; ts: string } | null;
}

export interface DeviceBindSession {
    sessionId: string;
    deviceId: string;
    status: string;
    createdAt: string;
}
