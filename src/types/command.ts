export interface Command {
    commandId: string;
    deviceId: string;
    type: string;
    payload: string;
    status: string;
    createdAt: string;
}

export interface CommandFormValues {
    deviceId: string;
    type: string;
    payload: Record<string, unknown>;
}
