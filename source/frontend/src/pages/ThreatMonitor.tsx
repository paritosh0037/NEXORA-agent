import { useState, useEffect } from 'react';
import PageTransition from '../components/ui/PageTransition';
import CyberCard from '../components/ui/CyberCard';
import { Terminal } from 'lucide-react';

const mockLogs = [
  "[SYS] Agent Alpha initiated scan on subnet 192.168.1.x",
  "[WARN] Unusual traffic spike detected from IP 45.33.22.1",
  "[ALERT] Blocked SQL Injection attempt on /api/auth",
  "[SYS] Threat signature database updated to v2.4.1",
  "[INFO] Agent Beta quarantined suspicious payload: trojan_v3.exe",
  "[CRIT] Multiple failed login attempts for user 'admin' from Tor node",
  "[WARN] Unrecognized API key usage detected",
];

const ThreatMonitor = () => {
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      setLogs(prev => {
        const newLogs = [...prev, mockLogs[currentIndex % mockLogs.length] + ` - [${new Date().toISOString()}]`];
        return newLogs.slice(-15); // Keep only last 15 logs
      });
      currentIndex++;
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <PageTransition className="space-y-6 h-full flex flex-col">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Live Threat Monitor</h1>
        <p className="text-gray-400">Real-time incoming attack vector analysis</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        <CyberCard title="Live Attack Feed" glowColor="red" className="lg:col-span-2 flex flex-col h-full">
          <div className="bg-black/50 border border-white/5 rounded-lg p-4 flex-1 overflow-hidden font-mono text-sm relative">
            <div className="absolute top-2 right-2 flex items-center gap-2">
              <span className="animate-pulse w-2 h-2 bg-neon-red rounded-full"></span>
              <span className="text-neon-red text-xs">REC</span>
            </div>
            <div className="space-y-2 h-full flex flex-col justify-end">
              {logs.map((log, i) => {
                let colorClass = 'text-gray-400';
                if (log.includes('[ALERT]') || log.includes('[CRIT]')) colorClass = 'text-neon-red text-glow-red font-bold';
                else if (log.includes('[WARN]')) colorClass = 'text-yellow-400';
                else if (log.includes('[SYS]')) colorClass = 'text-neon-cyan';

                return (
                  <div key={i} className={`animate-fade-in ${colorClass}`}>
                    <span className="opacity-50 mr-2">&gt;</span>{log}
                  </div>
                );
              })}
            </div>
          </div>
        </CyberCard>

        <div className="space-y-6">
          <CyberCard title="Active Countermeasures" glowColor="cyan">
            <div className="space-y-4">
              {['IP Blocking', 'Payload Inspection', 'Behavioral Analysis'].map((measure, i) => (
                <div key={i} className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/10">
                  <span className="text-gray-300">{measure}</span>
                  <span className="text-neon-green text-sm px-2 py-1 bg-neon-green/10 rounded-md border border-neon-green/20">ACTIVE</span>
                </div>
              ))}
            </div>
          </CyberCard>

          <CyberCard title="Threat Intelligence" glowColor="purple">
            <div className="flex items-center gap-4 mb-4">
              <Terminal className="text-neon-purple w-8 h-8" />
              <div>
                <p className="text-2xl font-bold text-white">Defcon 4</p>
                <p className="text-sm text-gray-400">Elevated Readiness</p>
              </div>
            </div>
            <p className="text-sm text-gray-500 italic">
              "Recent spike in automated scraping attempts. AI Agents are adapting firewall rules."
            </p>
          </CyberCard>
        </div>
      </div>
    </PageTransition>
  );
};

export default ThreatMonitor;
