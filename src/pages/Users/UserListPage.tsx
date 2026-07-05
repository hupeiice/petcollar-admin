import { Table, Tag, Switch, message } from 'antd';
import { useUsers, useToggleUserStatus } from '../../api/users';
import { usePagination } from '../../hooks/usePagination';

const roleColors: Record<string, string> = {
    admin: 'red',
    operator: 'blue',
    viewer: 'default',
};

export default function UserListPage() {
    const { pagination, toApiParams, onChange } = usePagination();
    const { data, isLoading } = useUsers(toApiParams());
    const toggleMutation = useToggleUserStatus();
    const users = data?.items;
    const total = data?.total ?? 0;

    const handleToggle = async (userId: string) => {
        try {
            await toggleMutation.mutateAsync(userId);
            message.success('用户状态已更新');
        } catch {
            message.error('操作失败');
        }
    };

    const columns = [
        { title: '用户 ID', dataIndex: 'id', key: 'id' },
        { title: '用户名', dataIndex: 'username', key: 'username' },
        {
            title: '角色', dataIndex: 'role', key: 'role',
            render: (role: string) => <Tag color={roleColors[role] ?? 'default'}>{role}</Tag>,
        },
        {
            title: '状态', dataIndex: 'status', key: 'status',
            render: (status: string, record: { id: string }) => (
                <Switch
                    checked={status === 'active'}
                    onChange={() => handleToggle(record.id)}
                    loading={toggleMutation.isPending}
                />
            ),
        },
        { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt' },
        { title: '最后登录', dataIndex: 'lastLogin', key: 'lastLogin', render: (v?: string) => v ?? '-' },
    ];

    return (
        <div>
            <h2 style={{ marginBottom: 16 }}>用户管理</h2>
            <Table
                dataSource={users}
                columns={columns}
                rowKey="id"
                loading={isLoading}
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total,
                    onChange,
                    showSizeChanger: true,
                    showTotal: (t: number) => `共 ${t} 个用户`,
                }}
                locale={{ emptyText: '暂无用户数据' }}
            />
        </div>
    );
}
