import { useParams } from 'react-router-dom';
import { Card, Descriptions, Button, Space, message } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { useAckAlert, useResolveAlert } from '../../api/alerts';

export default function AlertDetailPage() {
    const { id } = useParams<{ id: string }>();
    const ackMutation = useAckAlert();
    const resolveMutation = useResolveAlert();

    const handleAck = async () => {
        try {
            await ackMutation.mutateAsync(id!);
            message.success('已确认告警');
        } catch {
            message.error('操作失败');
        }
    };

    const handleResolve = async () => {
        try {
            await resolveMutation.mutateAsync(id!);
            message.success('已解决告警');
        } catch {
            message.error('操作失败');
        }
    };

    return (
        <div>
            <Card title={`告警详情: ${id}`} style={{ marginBottom: 16 }}>
                <Descriptions column={2}>
                    <Descriptions.Item label="告警 ID">{id}</Descriptions.Item>
                    <Descriptions.Item label="状态">待补充</Descriptions.Item>
                </Descriptions>
            </Card>
            <Space>
                <Button type="primary" icon={<CheckCircleOutlined />} onClick={handleAck} loading={ackMutation.isPending}>
                    确认告警
                </Button>
                <Button icon={<CloseCircleOutlined />} onClick={handleResolve} loading={resolveMutation.isPending}>
                    解决告警
                </Button>
            </Space>
        </div>
    );
}
