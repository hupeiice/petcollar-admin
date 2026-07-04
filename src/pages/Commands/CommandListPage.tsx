import { useNavigate } from 'react-router-dom';
import { Table, Tag, Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useCommands } from '../../api/commands';
import { usePagination } from '../../hooks/usePagination';
import FilterBar from '../../components/FilterBar';

const statusColors: Record<string, string> = {
    pending: 'orange',
    sent: 'blue',
    delivered: 'green',
    failed: 'red',
};

export default function CommandListPage() {
    const navigate = useNavigate();
    const { pagination, toApiParams, onChange } = usePagination();
    const { data: commands, isLoading } = useCommands(toApiParams());

    const columns = [
        { title: '命令 ID', dataIndex: 'commandId', key: 'commandId' },
        { title: '设备 ID', dataIndex: 'deviceId', key: 'deviceId' },
        { title: '类型', dataIndex: 'type', key: 'type' },
        { title: '内容', dataIndex: 'payload', key: 'payload', ellipsis: true },
        {
            title: '状态',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => (
                <Tag color={statusColors[status] ?? 'default'}>{status}</Tag>
            ),
        },
        { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt' },
    ];

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <h2>命令管理</h2>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/commands/new')}>
                    发送命令
                </Button>
            </div>
            <FilterBar searchPlaceholder="搜索设备 ID..." />
            <Table
                dataSource={commands}
                columns={columns}
                rowKey="commandId"
                loading={isLoading}
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total: commands?.length ?? 0,
                    onChange,
                    showSizeChanger: true,
                }}
                locale={{ emptyText: '暂无命令记录' }}
            />
        </div>
    );
}
