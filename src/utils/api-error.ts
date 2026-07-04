// 错误码映射表
const ERROR_CODE_MAP: Record<string, string> = {
    'INVALID_PARAMS': '参数错误',
    'UNAUTHORIZED': '未授权',
    'DEVICE_NOT_FOUND': '设备不存在',
    'GEOFENCE_NOT_FOUND': '围栏不存在',
    'ALERT_NOT_FOUND': '告警不存在',
    'TASK_NOT_FOUND': '任务不存在',
    'OPERATION_FAILED': '操作失败',
};

export function getErrorMessage(code: string): string {
    return ERROR_CODE_MAP[code] ?? '未知错误';
}
