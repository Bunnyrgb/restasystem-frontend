import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { FileText, Search, Activity, Calendar } from 'lucide-react';
import { toast } from 'react-toastify';

const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogs();
  }, []);

  useEffect(() => {
    filterLogs();
  }, [searchQuery, logs]);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/audit-logs');
      setLogs(res.data);
    } catch (e) {
      toast.error("Failed to load audit logs trail");
    } finally {
      setLoading(false);
    }
  };

  const filterLogs = () => {
    let temp = [...logs];
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      temp = temp.filter(log => 
        log.action.toLowerCase().includes(query) || 
        (log.details && log.details.toLowerCase().includes(query)) ||
        (log.user && log.user.email.toLowerCase().includes(query))
      );
    }
    setFilteredLogs(temp);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Header and Search */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-slate-200/50 dark:border-slate-800/40 pb-4">
        <div className="space-y-1 w-full">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <FileText className="h-5.5 w-5.5 text-amber-500" /> System Audit Logs
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs">Security trail monitoring database modifications, auth events, and orders.</p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search logs..."
            className="glass-input w-full pl-9 py-1.5 text-xs"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Logs Table */}
      <div className="glass-card p-6 overflow-x-auto">
        <table className="w-full text-left border-collapse text-2xs">
          <thead>
            <tr className="border-b border-slate-200/50 dark:border-slate-800/40 text-slate-400 font-semibold uppercase">
              <th className="py-2.5">Log ID</th>
              <th className="py-2.5">User</th>
              <th className="py-2.5">Action Event</th>
              <th className="py-2.5">Details</th>
              <th className="py-2.5 text-center">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-600 dark:text-slate-200">
            {filteredLogs.map(log => (
              <tr key={log.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/10">
                <td className="py-3 font-mono text-slate-400">{log.id}</td>
                <td className="py-3 font-semibold text-slate-700 dark:text-slate-300">{log.user?.email || 'System'}</td>
                <td className="py-3">
                  <span className="px-2 py-0.5 rounded font-mono font-bold text-[9px] bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {log.action}
                  </span>
                </td>
                <td className="py-3 text-slate-500 leading-normal">{log.details}</td>
                <td className="py-3 text-center text-slate-400 font-mono">
                  {log.timestamp ? log.timestamp.replace('T', ' ').substring(0, 19) : 'N/A'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default AuditLogs;
