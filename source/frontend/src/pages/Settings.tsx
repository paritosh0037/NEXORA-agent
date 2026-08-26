import PageTransition from '../components/ui/PageTransition';
import CyberCard from '../components/ui/CyberCard';
import { Shield, Key, Bell, Palette, Globe } from 'lucide-react';

const Settings = () => {
  return (
    <PageTransition className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Platform Settings</h1>
        <p className="text-gray-400">Configure core system parameters and security policies</p>
      </div>

      <div className="grid gap-6">
        <CyberCard title="Security Policies">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-white/5 rounded border border-white/5 hover:border-white/10 transition-colors">
              <div className="flex items-center gap-3">
                <Shield className="text-neon-cyan w-5 h-5" />
                <div>
                  <p className="text-white font-medium">Strict Access Control</p>
                  <p className="text-xs text-gray-400">Require MFA for all administrative actions</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-cyan shadow-[0_0_10px_rgba(0,255,102,0.5)]"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-3 bg-white/5 rounded border border-white/5 hover:border-white/10 transition-colors">
              <div className="flex items-center gap-3">
                <Globe className="text-neon-green w-5 h-5" />
                <div>
                  <p className="text-white font-medium">Auto-Ban Malicious IPs</p>
                  <p className="text-xs text-gray-400">Instantly block IPs matching known threat signatures</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-green shadow-[0_0_10px_rgba(57,255,20,0.5)]"></div>
              </label>
            </div>
          </div>
        </CyberCard>

        <CyberCard title="API Keys">
          <div className="space-y-4">
            <p className="text-sm text-gray-400">Manage API keys for external integrations and automated scripts.</p>
            <div className="flex items-center gap-4 bg-black/50 p-3 rounded border border-white/10">
              <Key className="text-gray-500 w-5 h-5" />
              <div className="flex-1">
                <p className="font-mono text-sm text-white">Production Key (Main)</p>
                <p className="font-mono text-xs text-gray-500">sk_live_*************************</p>
              </div>
              <button className="px-3 py-1 text-xs bg-white/10 hover:bg-white/20 text-white rounded transition-colors">Revoke</button>
            </div>
            <button className="w-full py-2 border border-dashed border-white/20 rounded text-gray-400 hover:text-white hover:border-white/50 transition-colors text-sm">
              + Generate New API Key
            </button>
          </div>
        </CyberCard>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CyberCard title="Notifications">
             <div className="space-y-3">
               {['Email Alerts', 'Slack Webhook', 'SMS Critical Only'].map((item, i) => (
                 <div key={i} className="flex items-center gap-3">
                   <Bell className="w-4 h-4 text-gray-400" />
                   <span className="text-sm text-gray-300 flex-1">{item}</span>
                   <button className="text-neon-cyan text-xs hover:underline">Configure</button>
                 </div>
               ))}
             </div>
          </CyberCard>
          
          <CyberCard title="Appearance">
             <div className="space-y-4">
               <div className="flex items-center gap-3">
                 <Palette className="w-4 h-4 text-gray-400" />
                 <span className="text-sm text-gray-300 flex-1">Theme Mode</span>
                 <select className="bg-black/50 border border-white/10 rounded px-2 py-1 text-sm text-white focus:border-neon-cyan outline-none">
                   <option>Cyber Dark (Default)</option>
                   <option>Matrix Green</option>
                   <option>Blood Red</option>
                 </select>
               </div>
               <div className="flex items-center justify-between">
                 <span className="text-sm text-gray-300">Enable Matrix Rain</span>
                 <input type="checkbox" defaultChecked className="accent-neon-cyan" />
               </div>
             </div>
          </CyberCard>
        </div>
      </div>
    </PageTransition>
  );
};

export default Settings;
