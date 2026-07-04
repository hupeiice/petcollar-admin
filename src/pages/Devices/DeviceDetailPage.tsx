import { useParams } from 'react-router-dom';
import { Card, Descriptions, Tabs, Spin, Empty } from 'antd';
import { useDeviceDetail } from '../../api/devices';

export default function DeviceDetailPage() {
    const { id } = useParams<{ id: string }>();
    const { data: device, isLoading, isError } = useDeviceDetail(id!);

    if (isLoading) return <Spin size="large" style={{ display: 'block', margin: '100px auto' }} />;
    if (isError || !device) return <div>设备不存在或加载失败</div>;

    return (
        <div>
            <Card title={`设备详情: ${device.deviceId}`} style={{ marginBottom: 16 }}>
                <Descriptions column={2}>
                    <Descriptions.Item label="设备 ID">{device.deviceId}</Descriptions.Item>
                    <Descriptions.Item label="创建时间">{device.createdAt}</Descriptions.Item>
                    <Descriptions.Item label="位置">
                        {device.location
                            ? `${device.location.lat}, ${device.location.lng} (${device.location.ts})`
                            : '暂无位置数据'}
                    </Descriptions.Item>
                </Descriptions>
            </Card>
            <Tabs
                items={[
                    { key: 'overview', label: '概览', children: <div>概览信息（待补充）</div> },
                    { key: 'alerts', label: '告警', children: <Empty description="告警列表（待实现）" /> },
                    { key: 'geofences', label: '围栏', children: <Empty description="关联围栏（待实现）" /> },
                    { key: 'commands', label: '命令', children: <Empty description="命令历史（待实现）" /> },
                    { key: 'ota', label: 'OTA', children: <Empty description="OTA 记录（待实现）" /> },
                    { key: 'logs', label: '日志', children: <Empty description="操作日志（待实现）" /> },
                ]}
            />
        </div>
    );
}
