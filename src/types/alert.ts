export interface Alert {
    id: string;
    deviceId: string;
    type: string;
    severity: string;
    status: string;
    ts: string;
}

export interface AlertDetail extends Alert {
    detail: string;
    resolvedAt?: string;
    acknowledgedAt?: string;
}
