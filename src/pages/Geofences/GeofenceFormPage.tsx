import { useParams, useNavigate } from 'react-router-dom';
import { Card, Form, Input, Select, InputNumber, Button, message } from 'antd';
import { useCreateGeofence, useUpdateGeofence, useGeofences } from '../../api/geofences';
import './GeofenceFormPage.css';

export default function GeofenceFormPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [form] = Form.useForm();
    const createMutation = useCreateGeofence();
    const updateMutation = useUpdateGeofence();
    const isEdit = !!id;

    const { data: geofences } = useGeofences();
    const initialValues = isEdit
        ? geofences?.find((g) => g.id === id)
        : { type: 'GeoCircle' };

    const handleSubmit = async (values: Record<string, unknown>) => {
        try {
            if (isEdit) {
                await updateMutation.mutateAsync({ id: id!, ...values });
                message.success('围栏已更新');
            } else {
                await createMutation.mutateAsync(values);
                message.success('围栏已创建');
            }
            navigate('/geofences');
        } catch {
            message.error('操作失败');
        }
    };

    return (
        <div>
            <Card title={isEdit ? '编辑围栏' : '创建围栏'}>
                <Form
                    form={form}
                    layout="vertical"
                    initialValues={initialValues}
                    onFinish={handleSubmit}
                    className="geofence-form"
                >
                    <Form.Item name="name" label="围栏名称" rules={[{ required: true, message: '请输入围栏名称' }]}>
                        <Input placeholder="请输入围栏名称" />
                    </Form.Item>
                    <Form.Item name="type" label="围栏类型" rules={[{ required: true }]}>
                        <Select
                            options={[
                                { label: '圆形围栏', value: 'GeoCircle' },
                                { label: '多边形围栏', value: 'GeoPolygon' },
                            ]}
                        />
                    </Form.Item>
                    <Form.Item name="radius" label="半径（米）">
                        <InputNumber min={0} style={{ width: '100%' }} placeholder="仅圆形围栏需要" />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={createMutation.isPending || updateMutation.isPending}>
                            {isEdit ? '保存修改' : '创建围栏'}
                        </Button>
                        <Button style={{ marginLeft: 8 }} onClick={() => navigate('/geofences')}>
                            取消
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
}
