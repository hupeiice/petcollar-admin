import { useNavigate } from 'react-router-dom';
import { Card, Form, Input, Select, Button, message } from 'antd';
import { useSendCommand } from '../../api/commands';

const commandTypes = [
    { label: '定位', value: 'locate' },
    { label: '重启', value: 'reboot' },
    { label: '更新配置', value: 'update_config' },
    { label: '固件升级', value: 'firmware_upgrade' },
];

export default function CommandFormPage() {
    const navigate = useNavigate();
    const [form] = Form.useForm();
    const sendMutation = useSendCommand();

    const handleSubmit = async (values: Record<string, unknown>) => {
        try {
            await sendMutation.mutateAsync(values);
            message.success('命令已发送');
            navigate('/commands');
        } catch {
            message.error('发送失败');
        }
    };

    return (
        <div>
            <Card title="发送命令">
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleSubmit}
                    style={{ maxWidth: 600 }}
                >
                    <Form.Item
                        name="deviceId"
                        label="目标设备"
                        rules={[{ required: true, message: '请输入设备 ID' }]}
                    >
                        <Input placeholder="请输入设备 ID" />
                    </Form.Item>
                    <Form.Item
                        name="type"
                        label="命令类型"
                        rules={[{ required: true, message: '请选择命令类型' }]}
                    >
                        <Select options={commandTypes} placeholder="请选择命令类型" />
                    </Form.Item>
                    <Form.Item name="payload" label="命令参数">
                        <Input.TextArea rows={4} placeholder="可选：输入 JSON 格式的参数" />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={sendMutation.isPending}>
                            发送
                        </Button>
                        <Button style={{ marginLeft: 8 }} onClick={() => navigate('/commands')}>
                            取消
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
}
