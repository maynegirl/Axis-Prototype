import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Landing from './pages/Landing.jsx'
import ManagerDashboard from './pages/ManagerDashboard.jsx'
import SupervisorDashboard from './pages/SupervisorDashboard.jsx'
import OrgDashboard from './pages/OrgDashboard.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <div className="page-wrapper">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/manager" element={<ManagerDashboard />} />
          <Route path="/supervisor" element={<SupervisorDashboard />} />
          <Route path="/org" element={<OrgDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
