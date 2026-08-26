import PageTransition from '../components/ui/PageTransition';
import CyberCard from '../components/ui/CyberCard';
import { Cpu } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip } from 'recharts';

const agents = [
  { id: 'Agent-Alpha', type: 'Defense', status: 'Active', trust: 99, uptime: '99.9%', color: 'cyan' },
  { id: 'Agent-Beta', type: 'Recon', status: 'Active', trust: 98, uptime: '99.5%', color: 'purple' },
  { id: 'Agent-Gamma', type: 'Analysis', status: 'Idle', trust: 100, uptime: '100%', color: 'green' },
  { id: 'Agent-Delta', type: 'Hunter', status: 'Active', trust: 95, uptime: '98.2%', color: 'red' },
];

const performanceData = [
  { name: 'Alpha', actions: 4000 },
  { name: 'Beta', actions: 3000 },
  { name: 'Gamma', actions: 2000 },
  { name: 'Delta', actions: 2780 },
];

const AgentMonitor = () => {
  return (
    <PageTransition className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Agent Monitoring</h1>
        <p className="text-gray-400">Status and health of AI security operatives</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {agents.map((agent) => (
          <CyberCard key={agent.id} glowColor={agent.color as "cyan" | "purple" | "green" | "red"} className="relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-white">{agent.id}</h3>
                <span className="text-xs text-gray-400 bg-white/5 px-2 py-1 rounded mt-1 inline-block">{agent.type}</span>
              </div>
              <div className={`p-2 rounded-lg bg-neon-${agent.color}/10 text-neon-${agent.color} border border-neon-${agent.color}/20`}>
                <Cpu size={20} />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Status</span>
                <span className={`text-${agent.status === 'Active' ? 'neon-green' : 'gray-400'} flex items-center gap-1`}>
                  {agent.status === 'Active' && <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse"></span>}
                  {agent.status}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Trust Score</span>
                <span className="text-white font-mono">{agent.trust}/100</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Uptime</span>
                <span className="text-white font-mono">{agent.uptime}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-white/5 flex gap-2">
               <button className="flex-1 py-2 text-xs bg-white/5 hover:bg-white/10 rounded border border-white/10 transition-colors">Logs</button>
               <button className="flex-1 py-2 text-xs bg-white/5 hover:bg-white/10 rounded border border-white/10 transition-colors">Configure</button>
            </div>
          </CyberCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CyberCard title="Agent Workload Distribution">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <XAxis dataKey="name" stroke="#888" />
                  <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#050a05', borderColor: 'rgba(0,255,102,0.2)' }} />
                  <Bar dataKey="actions" fill="#00ff66" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
        </CyberCard>

        <CyberCard title="System Resources">
           <div className="space-y-6">
             {/* Simple resource bars */}
             <div>
               <div className="flex justify-between text-sm mb-1">
                 <span className="text-gray-400">Compute Core Usage</span>
                 <span className="text-neon-cyan">78%</span>
               </div>
               <div className="w-full bg-white/5 rounded-full h-2">
                 <div className="bg-neon-cyan h-2 rounded-full" style={{ width: '78%' }}></div>
               </div>
             </div>
             <div>
               <div className="flex justify-between text-sm mb-1">
                 <span className="text-gray-400">Memory Allocation</span>
                 <span className="text-neon-purple">64%</span>
               </div>
               <div className="w-full bg-white/5 rounded-full h-2">
                 <div className="bg-neon-purple h-2 rounded-full" style={{ width: '64%' }}></div>
               </div>
             </div>
             <div>
               <div className="flex justify-between text-sm mb-1">
                 <span className="text-gray-400">Network Bandwidth</span>
                 <span className="text-neon-green">42%</span>
               </div>
               <div className="w-full bg-white/5 rounded-full h-2">
                 <div className="bg-neon-green h-2 rounded-full" style={{ width: '42%' }}></div>
               </div>
             </div>
           </div>
        </CyberCard>
      </div>

    </PageTransition>
  );
};

export default AgentMonitor;
