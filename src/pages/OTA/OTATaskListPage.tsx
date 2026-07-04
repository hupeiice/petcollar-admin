import { useNavigate } from 'react-router-dom';
import { Table, Button, Tag, Progress } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useOTATasks } from '../../api/ota';
import { usePagination } from '../../hooks/usePagination';

const statusColors: Record<string, string> = {
    pending: 'orange',
    in_progress: 'blue',
    completed: 'green',
    failed: 'red',
};

export default function OTATaskListPage() {
    const navigate = useNavigate();
    const { pagination, toApiParams, onChange } = usePagination();
    const { data: tasks, isLoading } = useOTATasks(toApiParams());

    const columns = [
        { title: '任务 ID', dataIndex: 'taskId', key: 'taskId' },
        { title: '固件版本', dataIndex: 'firmwareVersion', key: 'firmwareVersion' },
        { title: '目标设备数', dataIndex: 'targetDeviceCount', key: 'targetDeviceCount' },
        {
            title: '状态',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => <Tag color={statusColors[status] ?? 'default'}>{status}</Tag>,
        },
        {
            title: '进度',
            dataIndex: 'progress',
            key: 'progress',
            render: (progress: number) => <Progress percent={progress} size="small" />,
        },
        { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt' },
        {
            title: '操作',
            key: 'action',
            render: (_: unknown, record: { taskId: string }) => (
                <Button type="link" onClick={() => navigate(`/ota/${record.taskId}`)}>
                    查看详情
                </Button>
            ),
        },
    ];

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <h2>OTA 任务管理</h2>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/ota/new')}>
                    创建任务
                </Button>
            </div>
            <Table
                dataSource={tasks}
                columns={columns}
                rowKey="taskId"
                loading={isLoading}
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total: tasks?.length ?? 0,
                    onChange,
                    showSizeChanger: true,
                }}
                locale={{ emptyText: '暂无 OTA 任务' }}
            />
        </div>
    );
}
