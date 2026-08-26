import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import ThreatMonitor from './pages/ThreatMonitor';
import AgentMonitor from './pages/AgentMonitor';
import Reports from './pages/Reports';
import TrustChain from './pages/TrustChain';
import AuditLogs from './pages/AuditLogs';
import Settings from './pages/Settings';
import HeroSection from './components/MarvelIntro/HeroSection';
import { ScarabynthApp } from './components/Scarabynth/ScarabynthApp';

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Force user to the starting UI on a hard refresh
    if (!sessionStorage.getItem('hasStarted')) {
      sessionStorage.setItem('hasStarted', 'true');
      if (location.pathname !== '/') {
        navigate('/');
      }
    }
  }, [navigate, location.pathname]);

  return (
    <Routes>
      <Route path="/intro" element={<HeroSection />} />
      <Route path="/" element={<ScarabynthApp />} />
      <Route path="/dashboard" element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="threats" element={<ThreatMonitor />} />
        <Route path="agents" element={<AgentMonitor />} />
        <Route path="reports" element={<Reports />} />
        <Route path="trust-chain" element={<TrustChain />} />
        <Route path="logs" element={<AuditLogs />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default App;
