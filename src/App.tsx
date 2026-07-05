import { Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider, theme } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { AuthProvider } from './contexts/AuthContext';
import { useAuth } from './hooks/useAuth';
import AppLayout from './components/Layout/AppLayout';
import ErrorBoundary from './components/ErrorBoundary';
import LoginPage from './pages/Login/LoginPage';
import DeviceListPage from './pages/Devices/DeviceListPage';
import DeviceDetailPage from './pages/Devices/DeviceDetailPage';
import AlertListPage from './pages/Alerts/AlertListPage';
import AlertDetailPage from './pages/Alerts/AlertDetailPage';
import GeofenceListPage from './pages/Geofences/GeofenceListPage';
import GeofenceFormPage from './pages/Geofences/GeofenceFormPage';
import CommandListPage from './pages/Commands/CommandListPage';
import CommandFormPage from './pages/Commands/CommandFormPage';
import OTATaskListPage from './pages/OTA/OTATaskListPage';
import OTATaskCreatePage from './pages/OTA/OTATaskCreatePage';
import OTATaskDetailPage from './pages/OTA/OTATaskDetailPage';
import BindSessionListPage from './pages/BindSessions/BindSessionListPage';
import AuditLogListPage from './pages/AuditLogs/AuditLogListPage';
import AnalyticsPage from './pages/Analytics/AnalyticsPage';
import './App.css';

function RequireAuth({ children }: { children: JSX.Element }) {
    const { isAuthenticated } = useAuth();
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }
    return children;
}

function AppRoutes() {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route
                element={
                    <RequireAuth>
                        <AppLayout />
                    </RequireAuth>
                }
            >
                <Route path="/" element={<Navigate to="/devices" replace />} />
                <Route path="/devices" element={<DeviceListPage />} />
                <Route path="/devices/:id" element={<DeviceDetailPage />} />
                <Route path="/alerts" element={<AlertListPage />} />
                <Route path="/alerts/:id" element={<AlertDetailPage />} />
                <Route path="/geofences" element={<GeofenceListPage />} />
                <Route path="/geofences/new" element={<GeofenceFormPage />} />
                <Route path="/geofences/:id/edit" element={<GeofenceFormPage />} />
                <Route path="/commands" element={<CommandListPage />} />
                <Route path="/commands/new" element={<CommandFormPage />} />
                <Route path="/ota" element={<OTATaskListPage />} />
                <Route path="/ota/new" element={<OTATaskCreatePage />} />
                <Route path="/ota/:id" element={<OTATaskDetailPage />} />
                <Route path="/bind-sessions" element={<BindSessionListPage />} />
                <Route path="/audit-logs" element={<AuditLogListPage />} />
                <Route path="/analytics" element={<AnalyticsPage />} />
            </Route>
        </Routes>
    );
}

function App() {
    return (
        <ConfigProvider
            locale={zhCN}
            theme={{
                algorithm: theme.darkAlgorithm,
                token: {
                    colorBgBase: '#0d0d0d',
                    colorBgContainer: '#141414',
                    colorBgElevated: '#1a1a1a',
                    colorBorderSecondary: 'rgba(255,255,255,.06)',
                    colorBorder: 'rgba(255,255,255,.12)',
                    colorPrimary: '#22c55e',
                    colorPrimaryHover: '#16a34a',
                    colorTextBase: '#e5e5e5',
                    colorTextDescription: 'rgba(255,255,255,.4)',
                    colorTextDisabled: 'rgba(255,255,255,.2)',
                    colorError: '#ef4444',
                    colorWarning: '#f59e0b',
                    colorSuccess: '#22c55e',
                    borderRadius: 6,
                    borderRadiusLG: 8,
                    fontSize: 13,
                    controlHeight: 36,
                },
                components: {
                    Menu: {
                        itemBg: 'transparent',
                        itemColor: 'rgba(255,255,255,.4)',
                        itemSelectedBg: 'rgba(34,197,94,.1)',
                        itemSelectedColor: '#e5e5e5',
                        itemBorderRadius: 4,
                        itemHeight: 40,
                        collapsedWidth: 80,
                        collapsedIconSize: 18,
                    },
                    Table: {
                        headerBg: 'transparent',
                        headerColor: 'rgba(255,255,255,.4)',
                        rowHoverBg: 'rgba(255,255,255,.03)',
                        borderColor: 'rgba(255,255,255,.06)',
                        cellPaddingBlock: 12,
                        cellPaddingInline: 16,
                    },
                    Card: {
                        colorBgContainer: '#141414',
                        paddingLG: 16,
                        borderRadiusLG: 8,
                    },
                    Layout: {
                        bodyBg: '#0d0d0d',
                        headerBg: 'transparent',
                        siderBg: '#141414',
                        triggerBg: '#141414',
                        triggerColor: 'rgba(255,255,255,.4)',
                    },
                    Button: {
                        primaryColor: '#0d0d0d',
                        defaultBg: 'transparent',
                        defaultBorderColor: 'rgba(255,255,255,.12)',
                        defaultColor: '#e5e5e5',
                        borderRadius: 6,
                        controlHeight: 36,
                    },
                    Input: {
                        colorBgContainer: '#1a1a1a',
                        colorBorder: 'rgba(255,255,255,.12)',
                        activeBorderColor: '#22c55e',
                        hoverBorderColor: 'rgba(255,255,255,.2)',
                        borderRadius: 6,
                        controlHeight: 36,
                    },
                    Select: {
                        colorBgContainer: '#1a1a1a',
                        colorBorder: 'rgba(255,255,255,.12)',
                        optionSelectedBg: 'rgba(34,197,94,.1)',
                        borderRadius: 6,
                        controlHeight: 36,
                    },
                    DatePicker: {
                        colorBgContainer: '#1a1a1a',
                        colorBorder: 'rgba(255,255,255,.12)',
                        activeBorderColor: '#22c55e',
                        borderRadius: 6,
                        controlHeight: 36,
                    },
                    Tag: {
                        borderRadius: 4,
                    },
                    Modal: {
                        contentBg: '#141414',
                        headerBg: '#141414',
                        footerBg: '#141414',
                        borderRadiusLG: 8,
                    },
                    Tabs: {
                        inkBarColor: '#22c55e',
                        itemSelectedColor: '#22c55e',
                        itemHoverColor: '#16a34a',
                    },
                    Progress: {
                        defaultColor: '#22c55e',
                        remainingColor: 'rgba(255,255,255,.06)',
                        borderRadius: 4,
                    },
                },
            }}
        >
            <AuthProvider>
                <ErrorBoundary>
                    <AppRoutes />
                </ErrorBoundary>
            </AuthProvider>
        </ConfigProvider>
    );
}

export default App;
