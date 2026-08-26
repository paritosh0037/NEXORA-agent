import PageTransition from '../components/ui/PageTransition';
import CyberCard from '../components/ui/CyberCard';
import { Download, FileText, ChevronRight } from 'lucide-react';

const reports = [
  { id: 'INC-9942', title: 'Automated DDoS Mitigation', date: '2023-11-20 14:32', severity: 'High', status: 'Resolved' },
  { id: 'INC-9941', title: 'Suspicious API Key Usage', date: '2023-11-19 09:15', severity: 'Medium', status: 'Investigating' },
  { id: 'INC-9940', title: 'Agent Sandbox Escape Attempt', date: '2023-11-18 22:45', severity: 'Critical', status: 'Resolved' },
  { id: 'INC-9939', title: 'Routine Security Scan', date: '2023-11-18 00:00', severity: 'Info', status: 'Complete' },
];

const Reports = () => {
  return (
    <PageTransition className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Incident Reports</h1>
          <p className="text-gray-400">AI-generated security incident documentation</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/50 rounded-lg hover:bg-neon-cyan/20 transition-colors shadow-[0_0_10px_rgba(0,255,102,0.2)]">
          <Download size={18} />
          <span>Export All (PDF)</span>
        </button>
      </div>

      <CyberCard>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-gray-400 text-sm">
                <th className="py-4 px-4 font-medium">Incident ID</th>
                <th className="py-4 px-4 font-medium">Description</th>
                <th className="py-4 px-4 font-medium">Date</th>
                <th className="py-4 px-4 font-medium">Severity</th>
                <th className="py-4 px-4 font-medium">Status</th>
                <th className="py-4 px-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr key={report.id} className="border-b border-white/5 hover:bg-white/5 transition-colors group cursor-pointer">
                  <td className="py-4 px-4 font-mono text-sm text-gray-300 group-hover:text-neon-cyan">{report.id}</td>
                  <td className="py-4 px-4 text-white flex items-center gap-2">
                    <FileText size={16} className="text-gray-500" />
                    {report.title}
                  </td>
                  <td className="py-4 px-4 text-gray-400 text-sm">{report.date}</td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded text-xs border ${report.severity === 'Critical' ? 'bg-neon-red/10 text-neon-red border-neon-red/30' :
                        report.severity === 'High' ? 'bg-orange-500/10 text-orange-400 border-orange-500/30' :
                          report.severity === 'Medium' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30' :
                            'bg-gray-500/10 text-gray-400 border-gray-500/30'
                      }`}>
                      {report.severity}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-300">{report.status}</td>
                  <td className="py-4 px-4 text-right">
                    <button className="text-gray-500 hover:text-white transition-colors">
                      <ChevronRight size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CyberCard>

    </PageTransition>
  );
};

export default Reports;
