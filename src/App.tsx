import { Routes, Route, Navigate } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'

function App() {
  return (
    <ConfigProvider locale={zhCN}>
      <Routes>
        <Route path="/login" element={<div>Login Page</div>} />
        <Route element={<div>App Layout</div>}>
          <Route path="/" element={<Navigate to="/devices" replace />} />
          <Route path="/devices" element={<div>Device List</div>} />
          <Route path="/devices/:id" element={<div>Device Detail</div>} />
          <Route path="/alerts" element={<div>Alert List</div>} />
          <Route path="/alerts/:id" element={<div>Alert Detail</div>} />
          <Route path="/geofences" element={<div>Geofence List</div>} />
          <Route path="/geofences/new" element={<div>New Geofence</div>} />
          <Route path="/geofences/:id/edit" element={<div>Edit Geofence</div>} />
          <Route path="/commands" element={<div>Command List</div>} />
          <Route path="/commands/new" element={<div>New Command</div>} />
          <Route path="/ota" element={<div>OTA List</div>} />
          <Route path="/ota/new" element={<div>New OTA</div>} />
          <Route path="/ota/:id" element={<div>OTA Detail</div>} />
          <Route path="/bind-sessions" element={<div>Bind Sessions</div>} />
          <Route path="/audit-logs" element={<div>Audit Logs</div>} />
          <Route path="/analytics" element={<div>Analytics</div>} />
        </Route>
      </Routes>
    </ConfigProvider>
  )
}

export default App
