import { useNavigate } from 'react-router-dom';
import { Table, Tag, Button } from 'antd';
import { useAlerts } from '../../api/alerts';
import { usePagination } from '../../hooks/usePagination';
import FilterBar from '../../components/FilterBar';

const severityColors: Record<string, string> = {
    critical: 'red',
    warning: 'orange',
    info: 'blue',
};

export default function AlertListPage() {
    const navigate = useNavigate();
    const { pagination, toApiParams, onChange } = usePagination();

    // 全局告警列表（无 deviceId 参数时为全局）
    const { data: alerts, isLoading } = useAlerts('', toApiParams());

    const columns = [
        { title: '告警 ID', dataIndex: 'id', key: 'id' },
        { title: '设备 ID', dataIndex: 'deviceId', key: 'deviceId' },
        { title: '类型', dataIndex: 'type', key: 'type' },
        {
            title: '严重级别',
            dataIndex: 'severity',
            key: 'severity',
            render: (severity: string) => (
                <Tag color={severityColors[severity] ?? 'default'}>{severity}</Tag>
            ),
        },
        {
            title: '状态',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => (
                <Tag color={status === 'active' ? 'red' : 'green'}>{status}</Tag>
            ),
        },
        { title: '时间', dataIndex: 'ts', key: 'ts' },
        {
            title: '操作',
            key: 'action',
            render: (_: unknown, record: { id: string }) => (
                <Button type="link" onClick={() => navigate(`/alerts/${record.id}`)}>
                    查看详情
                </Button>
            ),
        },
    ];

    return (
        <div>
            <h2 style={{ marginBottom: 16 }}>告警管理</h2>
            <FilterBar searchPlaceholder="搜索设备 ID..." />
            <Table
                dataSource={alerts}
                columns={columns}
                rowKey="id"
                loading={isLoading}
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total: alerts?.length ?? 0,
                    onChange,
                    showSizeChanger: true,
                }}
                locale={{ emptyText: '暂无告警' }}
            />
        </div>
    );
}
