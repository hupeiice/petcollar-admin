export interface AuditLog {
    id: string;
    deviceId?: string;
    action: string;
    operator: string;
    reason?: string;
    detail?: string;
    ts: string;
}
