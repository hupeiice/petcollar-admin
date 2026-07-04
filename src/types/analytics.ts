export interface AnalyticsSummary {
    totalDevices: number;
    onlineDevices: number;
    alertCount: number;
}

export interface OnlineRate {
    date: string;
    rate: number;
}

export interface BindFunnel {
    step: string;
    count: number;
    conversionRate: number;
}

export interface ErrorCode {
    code: string;
    count: number;
    description: string;
}
