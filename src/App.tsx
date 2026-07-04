import { Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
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
        <ConfigProvider locale={zhCN}>
            <AuthProvider>
                <ErrorBoundary>
                    <AppRoutes />
                </ErrorBoundary>
            </AuthProvider>
        </ConfigProvider>
    );
}

export default App;
