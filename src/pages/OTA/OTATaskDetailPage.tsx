import { useParams } from 'react-router-dom';
import { Card, Descriptions, Table, Tag, Progress, Spin } from 'antd';
import { useOTATaskDetail } from '../../api/ota';

export default function OTATaskDetailPage() {
    const { id } = useParams<{ id: string }>();
    const { data: task, isLoading, isError } = useOTATaskDetail(id!);

    if (isLoading) return <Spin size="large" style={{ display: 'block', margin: '100px auto' }} />;
    if (isError || !task) return <div>任务不存在或加载失败</div>;

    const targetColumns = [
        { title: '设备 ID', dataIndex: 'deviceId', key: 'deviceId' },
        {
            title: '状态',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => <Tag>{status}</Tag>,
        },
        {
            title: '进度',
            dataIndex: 'progress',
            key: 'progress',
            render: (progress: number) => <Progress percent={progress} size="small" />,
        },
        { title: '更新时间', dataIndex: 'updatedAt', key: 'updatedAt' },
    ];

    return (
        <div>
            <Card title={`OTA 任务详情: ${task.taskId}`} style={{ marginBottom: 16 }}>
                <Descriptions column={2}>
                    <Descriptions.Item label="任务 ID">{task.taskId}</Descriptions.Item>
                    <Descriptions.Item label="固件版本">{task.firmwareVersion}</Descriptions.Item>
                    <Descriptions.Item label="目标设备数">{task.targetDeviceCount}</Descriptions.Item>
                    <Descriptions.Item label="状态"><Tag>{task.status}</Tag></Descriptions.Item>
                    <Descriptions.Item label="整体进度">
                        <Progress percent={task.progress} />
                    </Descriptions.Item>
                    <Descriptions.Item label="创建时间">{task.createdAt}</Descriptions.Item>
                </Descriptions>
            </Card>
            <Card title="设备升级进度">
                <Table
                    dataSource={task.targets}
                    columns={targetColumns}
                    rowKey="deviceId"
                    pagination={false}
                    locale={{ emptyText: '暂无目标设备' }}
                />
            </Card>
        </div>
    );
}
