import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Layout, Menu, Button, theme } from 'antd';
import {
    TabletOutlined,
    BellOutlined,
    EnvironmentOutlined,
    SendOutlined,
    SyncOutlined,
    LinkOutlined,
    FileTextOutlined,
    BarChartOutlined,
    LogoutOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../hooks/useAuth';
import './AppLayout.css';

const { Header, Sider, Content } = Layout;

const menuItems = [
    { key: '/devices', icon: <TabletOutlined />, label: '设备管理' },
    { key: '/alerts', icon: <BellOutlined />, label: '告警管理' },
    { key: '/geofences', icon: <EnvironmentOutlined />, label: '围栏管理' },
    { key: '/commands', icon: <SendOutlined />, label: '命令管理' },
    { key: '/ota', icon: <SyncOutlined />, label: 'OTA 管理' },
    { key: '/bind-sessions', icon: <LinkOutlined />, label: '绑定会话' },
    { key: '/audit-logs', icon: <FileTextOutlined />, label: '审计日志' },
    { key: '/analytics', icon: <BarChartOutlined />, label: '数据分析' },
];

export default function AppLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const { logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const { token: themeToken } = theme.useToken();

    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    const selectedKey = '/' + location.pathname.split('/').filter(Boolean)[0];

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sider
                collapsible
                collapsed={collapsed}
                onCollapse={setCollapsed}
                theme="dark"
                width={220}
            >
                <div className="app-logo">
                    {collapsed ? 'PC' : 'PetCollar Admin'}
                </div>
                <Menu
                    theme="dark"
                    mode="inline"
                    selectedKeys={[selectedKey]}
                    items={menuItems}
                    onClick={({ key }) => navigate(key)}
                />
            </Sider>
            <Layout>
                <Header
                    style={{
                        padding: '0 24px',
                        background: themeToken.colorBgContainer,
                        display: 'flex',
                        justifyContent: 'flex-end',
                        alignItems: 'center',
                        borderBottom: '1px solid #f0f0f0',
                    }}
                >
                    <Button
                        type="text"
                        icon={<LogoutOutlined />}
                        onClick={handleLogout}
                    >
                        退出登录
                    </Button>
                </Header>
                <Content style={{ margin: 24 }}>
                    <Outlet />
                </Content>
            </Layout>
        </Layout>
    );
}
