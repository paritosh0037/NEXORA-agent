import PageTransition from '../components/ui/PageTransition';
import CyberCard from '../components/ui/CyberCard';
import { ShieldAlert, Activity, Users, AlertTriangle } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { getHealthStatus, getTasks, getHistory, getState } from '../utils/api';

const Dashboard = () => {
  const [shouldAnimate] = useState(() => {
    if (typeof window !== 'undefined') {
      const played = sessionStorage.getItem('dashboardInnerPlayed');
      if (!played) {
        sessionStorage.setItem('dashboardInnerPlayed', 'true');
        return true;
      }
    }
    return false;
  });

  const [backendStatus, setBackendStatus] = useState<'Checking...' | 'Connected' | 'Disconnected'>('Checking...');
  const [tasks, setTasks] = useState<any[]>([]);
  const [history, setHistory] = useState<any[]>([]);
  const [envState, setEnvState] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        await getHealthStatus();
        setBackendStatus('Connected');

        const [tasksData, historyData, stateData] = await Promise.all([
          getTasks(),
          getHistory(),
          getState()
        ]);
        setTasks(tasksData);
        setHistory(historyData);
        setEnvState(stateData);
      } catch (error) {
        setBackendStatus('Disconnected');
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const totalEmailsTriaged = envState ? envState.total_steps : 0;
  const pendingTasks = tasks.length;
  const averageScore = envState ? envState.average_reward : 0;

  const chartData = history.slice(0, 20).reverse().map((h: any) => {
    const d = new Date(h.completed_at);
    return {
      time: `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`,
      score: Number(h.score.toFixed(2)),
    };
  });

  const safeChartData = chartData.length > 0 ? chartData : [{ time: '00:00', score: 0 }];
  const riskScore = Math.round(averageScore * 100);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.4
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const animState = shouldAnimate ? "hidden" : "show";

  return (
    <PageTransition className="space-y-6">
      <motion.div
        variants={container}
        initial={animState}
        animate="show"
        className="space-y-6"
      >
        <motion.div variants={item} className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">SOC Dashboard</h1>
            <p className="text-gray-400">Real-time threat analysis and system overview</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex h-3 w-3 relative">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${backendStatus === 'Connected' ? 'bg-neon-green' : backendStatus === 'Checking...' ? 'bg-yellow-500' : 'bg-red-500'} opacity-75`}></span>
              <span className={`relative inline-flex rounded-full h-3 w-3 ${backendStatus === 'Connected' ? 'bg-neon-green' : backendStatus === 'Checking...' ? 'bg-yellow-500' : 'bg-red-500'}`}></span>
            </span>
            <span className={`${backendStatus === 'Connected' ? 'text-neon-green' : backendStatus === 'Checking...' ? 'text-yellow-500' : 'text-red-500'} font-mono text-sm`}>
              BACKEND: {backendStatus.toUpperCase()}
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div variants={item}>
            <CyberCard glowColor="cyan" className="flex items-center gap-4 h-full">
              <div className="p-3 bg-neon-cyan/10 rounded-lg text-neon-cyan border border-neon-cyan/20">
                <ShieldAlert size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-400">Total Emails Triaged</p>
                <p className="text-2xl font-bold text-white">{totalEmailsTriaged}</p>
              </div>
            </CyberCard>
          </motion.div>
          <motion.div variants={item}>
            <CyberCard glowColor="red" className="flex items-center gap-4 h-full">
              <div className="p-3 bg-neon-red/10 rounded-lg text-neon-red border border-neon-red/20">
                <AlertTriangle size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-400">Pending Tasks</p>
                <p className="text-2xl font-bold text-white">{pendingTasks}</p>
              </div>
            </CyberCard>
          </motion.div>
          <motion.div variants={item}>
            <CyberCard glowColor="purple" className="flex items-center gap-4 h-full">
              <div className="p-3 bg-neon-purple/10 rounded-lg text-neon-purple border border-neon-purple/20">
                <Activity size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-400">Average Triage Score</p>
                <p className="text-2xl font-bold text-white">{averageScore.toFixed(2)}</p>
              </div>
            </CyberCard>
          </motion.div>
          <motion.div variants={item}>
            <CyberCard glowColor="green" className="flex items-center gap-4 h-full">
              <div className="p-3 bg-neon-green/10 rounded-lg text-neon-green border border-neon-green/20">
                <Users size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-400">Active AI Agents</p>
                <p className="text-2xl font-bold text-white">1</p>
              </div>
            </CyberCard>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div variants={item} className="lg:col-span-2">
            <CyberCard title="Agent Performance Over Time" className="h-[400px]">
              <div className="h-full w-full pb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={safeChartData}>
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00ff66" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#00ff66" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis dataKey="time" stroke="#666" tick={{ fill: '#888' }} />
                    <YAxis stroke="#666" tick={{ fill: '#888' }} domain={[0, 1]} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#050a05', borderColor: 'rgba(0,255,102,0.2)', color: '#fff' }}
                      itemStyle={{ color: '#00ff66' }}
                    />
                    <Area type="monotone" dataKey="score" stroke="#00ff66" fillOpacity={1} fill="url(#colorScore)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CyberCard>
          </motion.div>

          <motion.div variants={item}>
            <CyberCard title="Overall Accuracy Score" className="h-[400px] flex flex-col items-center justify-center relative">
              <div className="relative w-48 h-48 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="96" cy="96" r="88" stroke="rgba(255,255,255,0.05)" strokeWidth="12" fill="none" />
                  <circle
                    cx="96" cy="96" r="88"
                    stroke="#39ff14"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray="553"
                    strokeDashoffset={553 - (553 * riskScore) / 100}
                    className="drop-shadow-[0_0_10px_rgba(57,255,20,0.5)] transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-5xl font-bold text-white text-glow-green">{riskScore}</span>
                  <span className="text-sm text-neon-green">/ 100</span>
                </div>
              </div>
              <div className="mt-8 text-center">
                <p className="text-xl font-semibold text-white">Agent Performance</p>
                <p className="text-sm text-gray-400 mt-1">Average accuracy of AI triage agents.</p>
              </div>
            </CyberCard>
          </motion.div>
        </div>
      </motion.div>
    </PageTransition>
  );
};

export default Dashboard;
