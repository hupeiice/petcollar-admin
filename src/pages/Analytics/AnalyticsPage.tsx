import { Row, Col, Card, Statistic, Table, Steps, Empty, Spin } from 'antd';
import { useAnalyticsSummary, useOnlineRate, useBindFunnel, useTopErrorCodes } from '../../api/analytics';

function SummaryCards() {
    const { data: summary, isLoading } = useAnalyticsSummary();

    if (isLoading) return <Spin />;
    if (!summary) return <Empty description="暂无数据" />;

    return (
        <Row gutter={[24, 24]}>
            <Col span={8}>
                <Card>
                    <Statistic title="设备总数" value={summary.totalDevices} />
                </Card>
            </Col>
            <Col span={8}>
                <Card>
                    <Statistic title="在线设备" value={summary.onlineDevices} suffix={`/ ${summary.totalDevices}`} />
                </Card>
            </Col>
            <Col span={8}>
                <Card>
                    <Statistic title="告警数" value={summary.alertCount} valueStyle={{ color: summary.alertCount > 0 ? '#cf1322' : undefined }} />
                </Card>
            </Col>
        </Row>
    );
}

function OnlineRateChart() {
    const { data: rates, isLoading } = useOnlineRate();

    if (isLoading) return <Spin />;
    if (!rates || rates.length === 0) return <Empty description="暂无在线率数据" />;

    const columns = [
        { title: '日期', dataIndex: 'date', key: 'date' },
        { title: '在线率', dataIndex: 'rate', key: 'rate', render: (rate: number) => `${(rate * 100).toFixed(1)}%` },
    ];

    return <Table dataSource={rates} columns={columns} rowKey="date" pagination={false} size="small" />;
}

function BindFunnelSteps() {
    const { data: funnel, isLoading } = useBindFunnel();

    if (isLoading) return <Spin />;
    if (!funnel || funnel.length === 0) return <Empty description="暂无绑定漏斗数据" />;

    return (
        <Steps
            direction="vertical"
            current={funnel.length - 1}
            items={funnel.map((f) => ({
                title: f.step,
                description: `${f.count} 次 (${(f.conversionRate * 100).toFixed(1)}%)`,
            }))}
        />
    );
}

function TopErrorCodesTable() {
    const { data: errorCodes, isLoading } = useTopErrorCodes();

    if (isLoading) return <Spin />;
    if (!errorCodes || errorCodes.length === 0) return <Empty description="暂无错误码数据" />;

    const columns = [
        { title: '错误码', dataIndex: 'code', key: 'code' },
        { title: '说明', dataIndex: 'description', key: 'description' },
        { title: '次数', dataIndex: 'count', key: 'count' },
    ];

    return <Table dataSource={errorCodes} columns={columns} rowKey="code" pagination={false} size="small" />;
}

export default function AnalyticsPage() {
    return (
        <div>
            <h2 style={{ marginBottom: 16 }}>数据分析</h2>
            <SummaryCards />
            <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
                <Col span={12}>
                    <Card title="在线率">
                        <OnlineRateChart />
                    </Card>
                </Col>
                <Col span={12}>
                    <Card title="绑定漏斗">
                        <BindFunnelSteps />
                    </Card>
                </Col>
            </Row>
            <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
                <Col span={24}>
                    <Card title="TOP 错误码">
                        <TopErrorCodesTable />
                    </Card>
                </Col>
            </Row>
        </div>
    );
}
