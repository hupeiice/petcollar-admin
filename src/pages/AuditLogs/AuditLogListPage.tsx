import { Table } from 'antd';
import { useAuditLogs } from '../../api/admin';
import { usePagination } from '../../hooks/usePagination';
import FilterBar from '../../components/FilterBar';

export default function AuditLogListPage() {
    const { pagination, toApiParams, onChange } = usePagination();
    const { data: logs, isLoading } = useAuditLogs(toApiParams());

    const columns = [
        { title: 'ID', dataIndex: 'id', key: 'id' },
        { title: '设备 ID', dataIndex: 'deviceId', key: 'deviceId' },
        { title: '原因', dataIndex: 'reason', key: 'reason' },
        { title: '详情', dataIndex: 'detail', key: 'detail', ellipsis: true },
        { title: '时间', dataIndex: 'ts', key: 'ts' },
    ];

    return (
        <div>
            <h2 style={{ marginBottom: 16 }}>审计日志</h2>
            <FilterBar searchPlaceholder="搜索设备 ID..." showDatePicker />
            <Table
                dataSource={logs}
                columns={columns}
                rowKey="id"
                loading={isLoading}
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total: logs?.length ?? 0,
                    onChange,
                    showSizeChanger: true,
                }}
                locale={{ emptyText: '暂无审计日志' }}
            />
        </div>
    );
}
