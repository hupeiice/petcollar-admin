import { useNavigate } from 'react-router-dom';
import { Table, Button, Modal, Space } from 'antd';
import { EyeOutlined, DisconnectOutlined } from '@ant-design/icons';
import { useDevices, useUnbindDevice } from '../../api/devices';
import { usePagination } from '../../hooks/usePagination';

export default function DeviceListPage() {
    const navigate = useNavigate();
    const { pagination, toApiParams, onChange } = usePagination();
    const { data: devices, isLoading, isError } = useDevices(toApiParams());
    const unbindMutation = useUnbindDevice();

    const handleUnbind = (deviceId: string) => {
        Modal.confirm({
            title: '确认解绑',
            content: `确定要解绑设备 ${deviceId} 吗？`,
            onOk: () => unbindMutation.mutateAsync(deviceId),
        });
    };

    if (isError) {
        return <div>加载失败，请稍后重试</div>;
    }

    const columns = [
        { title: '设备 ID', dataIndex: 'deviceId', key: 'deviceId' },
        { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt' },
        {
            title: '操作',
            key: 'action',
            render: (_: unknown, record: { deviceId: string }) => (
                <Space>
                    <Button
                        type="link"
                        icon={<EyeOutlined />}
                        onClick={() => navigate(`/devices/${record.deviceId}`)}
                    >
                        查看
                    </Button>
                    <Button
                        type="link"
                        danger
                        icon={<DisconnectOutlined />}
                        onClick={() => handleUnbind(record.deviceId)}
                        loading={unbindMutation.isPending}
                    >
                        解绑
                    </Button>
                </Space>
            ),
        },
    ];

    return (
        <div>
            <h2 style={{ marginBottom: 16 }}>设备管理</h2>
            <Table
                dataSource={devices}
                columns={columns}
                rowKey="deviceId"
                loading={isLoading}
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total: devices?.length ?? 0,
                    onChange,
                    showSizeChanger: true,
                    showTotal: (total: number) => `共 ${total} 台设备`,
                }}
                locale={{ emptyText: '暂无设备数据' }}
            />
        </div>
    );
}
