import { Badge } from 'antd';

type DeviceStatus = 'online' | 'offline' | 'alert';

interface Props {
    status: DeviceStatus;
}

const statusConfig: Record<DeviceStatus, { color: string; text: string }> = {
    online: { color: 'green', text: '在线' },
    offline: { color: 'default', text: '离线' },
    alert: { color: 'red', text: '告警' },
};

export default function DeviceStatusBadge({ status }: Props) {
    const config = statusConfig[status] ?? { color: 'default', text: '未知' };
    return <Badge color={config.color} text={config.text} />;
}
