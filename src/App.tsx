import { Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { AuthProvider } from './contexts/AuthContext';
import { useAuth } from './hooks/useAuth';
import AppLayout from './components/Layout/AppLayout';
import ErrorBoundary from './components/ErrorBoundary';
import LoginPage from './pages/Login/LoginPage';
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
                <Route path="/devices" element={<div>设备列表</div>} />
                <Route path="/devices/:id" element={<div>设备详情</div>} />
                <Route path="/alerts" element={<div>告警列表</div>} />
                <Route path="/alerts/:id" element={<div>告警详情</div>} />
                <Route path="/geofences" element={<div>围栏列表</div>} />
                <Route path="/geofences/new" element={<div>新建围栏</div>} />
                <Route path="/geofences/:id/edit" element={<div>编辑围栏</div>} />
                <Route path="/commands" element={<div>命令列表</div>} />
                <Route path="/commands/new" element={<div>发送命令</div>} />
                <Route path="/ota" element={<div>OTA 任务列表</div>} />
                <Route path="/ota/new" element={<div>创建 OTA 任务</div>} />
                <Route path="/ota/:id" element={<div>OTA 任务详情</div>} />
                <Route path="/bind-sessions" element={<div>绑定会话</div>} />
                <Route path="/audit-logs" element={<div>审计日志</div>} />
                <Route path="/analytics" element={<div>数据分析</div>} />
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
