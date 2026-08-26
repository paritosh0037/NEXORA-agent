import PageTransition from '../components/ui/PageTransition';
import CyberCard from '../components/ui/CyberCard';
import { Search, Filter } from 'lucide-react';

const logs = Array.from({ length: 20 }).map((_, i) => ({
  id: `LOG-${1000 + i}`,
  timestamp: new Date(Date.now() - i * 600000).toISOString().replace('T', ' ').substring(0, 19),
  event: ['Auth Success', 'Firewall Rule Updated', 'Agent Deployed', 'Port Scan Blocked'][Math.floor(Math.random() * 4)],
  source: `192.168.1.${Math.floor(Math.random() * 255)}`,
  severity: ['Info', 'Low', 'High'][Math.floor(Math.random() * 3)]
}));

const AuditLogs = () => {
  return (
    <PageTransition className="space-y-6 h-full flex flex-col">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">System Audit Logs</h1>
        <p className="text-gray-400">Immutable record of all system events and operations</p>
      </div>

      <CyberCard className="flex-1 flex flex-col p-4">
        <div className="flex gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search logs via regex or keywords..." 
              className="w-full bg-black/50 border border-white/10 rounded px-10 py-2 text-sm text-white focus:outline-none focus:border-neon-cyan font-mono"
            />
          </div>
          <button className="px-4 py-2 bg-white/5 border border-white/10 rounded flex items-center gap-2 hover:bg-white/10 transition-colors text-sm text-gray-300">
            <Filter size={16} /> Filter
          </button>
        </div>

        <div className="flex-1 overflow-auto border border-white/5 rounded-lg bg-black/30">
          <table className="w-full text-left border-collapse text-sm font-mono">
            <thead className="bg-white/5 sticky top-0 z-10">
              <tr className="text-gray-400">
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Log ID</th>
                <th className="py-3 px-4">Event</th>
                <th className="py-3 px-4">Source IP</th>
                <th className="py-3 px-4">Severity</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-2 px-4 text-gray-500">{log.timestamp}</td>
                  <td className="py-2 px-4 text-neon-cyan/70">{log.id}</td>
                  <td className="py-2 px-4 text-gray-300">{log.event}</td>
                  <td className="py-2 px-4 text-gray-400">{log.source}</td>
                  <td className="py-2 px-4">
                    <span className={`px-2 py-0.5 rounded text-xs ${
                      log.severity === 'High' ? 'text-neon-red bg-neon-red/10' :
                      log.severity === 'Low' ? 'text-yellow-400 bg-yellow-400/10' :
                      'text-gray-400 bg-white/5'
                    }`}>
                      {log.severity}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="mt-4 flex justify-between items-center text-sm text-gray-500 font-mono">
          <span>Showing 20 of 1,234,567 logs</span>
          <div className="flex gap-2">
            <button className="px-2 py-1 hover:text-white">&lt; Prev</button>
            <button className="px-2 py-1 bg-white/10 text-white rounded">1</button>
            <button className="px-2 py-1 hover:text-white">2</button>
            <button className="px-2 py-1 hover:text-white">3</button>
            <button className="px-2 py-1 hover:text-white">Next &gt;</button>
          </div>
        </div>
      </CyberCard>
    </PageTransition>
  );
};

export default AuditLogs;
