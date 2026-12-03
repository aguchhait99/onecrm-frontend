import React from 'react';
import { Download, FileText, Calendar, TrendingUp } from 'lucide-react';

export const Reports: React.FC = () => {
  const reports = [
    { id: 1, name: 'Monthly Sales Report', date: '2024-12-01', type: 'Sales', icon: TrendingUp },
    { id: 2, name: 'Lead Generation Report', date: '2024-12-01', type: 'Marketing', icon: FileText },
    { id: 3, name: 'Q4 Performance Summary', date: '2024-11-30', type: 'Performance', icon: Calendar },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Reports</h1>
          <p className="text-gray-400">Download and review reports</p>
        </div>
        <button className="btn-primary">Generate New Report</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report) => (
          <div key={report.id} className="glass-card-hover p-6 animate-slide-up">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 bg-primary-500/10 rounded-xl">
                <report.icon className="w-6 h-6 text-primary-400" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">{report.name}</h3>
                <p className="text-sm text-gray-400">{report.type}</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <span className="text-sm text-gray-400">{report.date}</span>
              <button className="flex items-center gap-2 text-sm text-primary-400 hover:text-primary-300">
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card p-6">
        <h2 className="text-xl font-bold mb-4">Quick Export</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button className="glass-card-hover p-4 text-left">
            <h3 className="font-semibold mb-1">Export Leads (CSV)</h3>
            <p className="text-sm text-gray-400">Download all leads data</p>
          </button>
          <button className="glass-card-hover p-4 text-left">
            <h3 className="font-semibold mb-1">Export Deals (CSV)</h3>
            <p className="text-sm text-gray-400">Download all deals data</p>
          </button>
          <button className="glass-card-hover p-4 text-left">
            <h3 className="font-semibold mb-1">Revenue Report (PDF)</h3>
            <p className="text-sm text-gray-400">Monthly revenue summary</p>
          </button>
          <button className="glass-card-hover p-4 text-left">
            <h3 className="font-semibold mb-1">Activity Report (PDF)</h3>
            <p className="text-sm text-gray-400">Team activity overview</p>
          </button>
        </div>
      </div>
    </div>
  );
};
