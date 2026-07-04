export interface OTATask {
    taskId: string;
    firmwareVersion: string;
    targetDeviceCount: number;
    status: string;
    progress: number;
    createdAt: string;
}

export interface OTATaskDetail extends OTATask {
    targets: OTATarget[];
}

export interface OTATarget {
    deviceId: string;
    status: string;
    progress: number;
    updatedAt: string;
}

export interface OTATaskFormValues {
    firmwareVersion: string;
    targetDeviceIds: string[];
    taskName?: string;
}
