import { Table } from 'antd';
import { useBindSessions } from '../../api/admin';
import { usePagination } from '../../hooks/usePagination';

export default function BindSessionListPage() {
    const { pagination, toApiParams, onChange } = usePagination();
    const { data: sessions, isLoading } = useBindSessions(toApiParams());

    const columns = [
        { title: '会话 ID', dataIndex: 'sessionId', key: 'sessionId' },
        { title: '设备 ID', dataIndex: 'deviceId', key: 'deviceId' },
        { title: '状态', dataIndex: 'status', key: 'status' },
        { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt' },
    ];

    return (
        <div>
            <h2 style={{ marginBottom: 16 }}>绑定会话</h2>
            <Table
                dataSource={sessions}
                columns={columns}
                rowKey="sessionId"
                loading={isLoading}
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total: sessions?.length ?? 0,
                    onChange,
                    showSizeChanger: true,
                }}
                locale={{ emptyText: '暂无绑定会话' }}
            />
        </div>
    );
}
