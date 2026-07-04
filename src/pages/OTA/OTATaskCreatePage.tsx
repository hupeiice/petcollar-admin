import { useNavigate } from 'react-router-dom';
import { Card, Form, Input, Button, message } from 'antd';
import { useCreateOTATask } from '../../api/ota';

export default function OTATaskCreatePage() {
    const navigate = useNavigate();
    const [form] = Form.useForm();
    const createMutation = useCreateOTATask();

    const handleSubmit = async (values: Record<string, unknown>) => {
        try {
            await createMutation.mutateAsync(values);
            message.success('OTA 任务已创建');
            navigate('/ota');
        } catch {
            message.error('创建失败');
        }
    };

    return (
        <div>
            <Card title="创建 OTA 任务">
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleSubmit}
                    style={{ maxWidth: 600 }}
                >
                    <Form.Item
                        name="firmwareVersion"
                        label="固件版本"
                        rules={[{ required: true, message: '请输入固件版本' }]}
                    >
                        <Input placeholder="例如: 1.2.3" />
                    </Form.Item>
                    <Form.Item
                        name="targetDeviceIds"
                        label="目标设备"
                        rules={[{ required: true, message: '请输入目标设备 ID' }]}
                    >
                        <Input.TextArea rows={3} placeholder="输入设备 ID，多个用逗号分隔" />
                    </Form.Item>
                    <Form.Item name="taskName" label="任务名称">
                        <Input placeholder="可选" />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={createMutation.isPending}>
                            创建任务
                        </Button>
                        <Button style={{ marginLeft: 8 }} onClick={() => navigate('/ota')}>
                            取消
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
}
