import { useNavigate } from 'react-router-dom';
import { Table, Button, Switch, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useGeofences, useToggleGeofence } from '../../api/geofences';

export default function GeofenceListPage() {
    const navigate = useNavigate();
    const { data: geofences, isLoading } = useGeofences();
    const toggleMutation = useToggleGeofence();

    const handleToggle = async (id: string) => {
        try {
            await toggleMutation.mutateAsync(id);
            message.success('围栏状态已更新');
        } catch {
            message.error('操作失败');
        }
    };

    const columns = [
        { title: 'ID', dataIndex: 'id', key: 'id' },
        { title: '名称', dataIndex: 'name', key: 'name' },
        { title: '类型', dataIndex: 'type', key: 'type' },
        { title: '关联设备数', dataIndex: 'deviceCount', key: 'deviceCount' },
        { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt' },
        {
            title: '状态',
            dataIndex: 'status',
            key: 'status',
            render: (status: string, record: { id: string }) => (
                <Switch
                    checked={status === 'active'}
                    onChange={() => handleToggle(record.id)}
                    loading={toggleMutation.isPending}
                />
            ),
        },
        {
            title: '操作',
            key: 'action',
            render: (_: unknown, record: { id: string }) => (
                <Button type="link" onClick={() => navigate(`/geofences/${record.id}/edit`)}>
                    编辑
                </Button>
            ),
        },
    ];

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <h2>围栏管理</h2>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/geofences/new')}>
                    创建围栏
                </Button>
            </div>
            <Table
                dataSource={geofences}
                columns={columns}
                rowKey="id"
                loading={isLoading}
                locale={{ emptyText: '暂无围栏' }}
            />
        </div>
    );
}
