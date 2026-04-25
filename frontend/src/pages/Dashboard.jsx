import { useState, useEffect } from 'react';
import { getDashboardStats } from '../services/api';
import { ShieldCheck, ShieldAlert, Activity, RefreshCw } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center">
          <RefreshCw className="h-10 w-10 text-primary animate-spin mb-4" />
          <p className="text-slate-400">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center py-20">
        <ShieldAlert className="h-16 w-16 text-rose-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Error Loading Dashboard</h2>
        <p className="text-slate-400">Please make sure the backend is running.</p>
        <button onClick={fetchStats} className="mt-6 primary-btn">Try Again</button>
      </div>
    );
  }

  const pieData = [
    { name: 'Genuine', value: stats.total_genuine },
    { name: 'Fake', value: stats.total_fake }
  ];
  
  const COLORS = ['#10b981', '#f43f5e'];

  return (
    <div className="animate-fade-in-up">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Global <span className="gradient-text">Analytics</span></h1>
          <p className="text-slate-400">Overview of all review processing activity.</p>
        </div>
        <button onClick={fetchStats} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">
          <RefreshCw className="h-5 w-5 text-slate-300" />
        </button>
      </div>

      {/* Top Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-2">
            <Activity className="h-5 w-5 text-primary" />
            <h3 className="text-sm font-medium text-slate-400">Total Analyzed</h3>
          </div>
          <p className="text-3xl font-bold">{stats.total_analyzed}</p>
        </div>
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-2">
            <ShieldCheck className="h-5 w-5 text-emerald-500" />
            <h3 className="text-sm font-medium text-slate-400">Genuine Reviews</h3>
          </div>
          <p className="text-3xl font-bold text-emerald-400">{stats.total_genuine}</p>
        </div>
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-2">
            <ShieldAlert className="h-5 w-5 text-rose-500" />
            <h3 className="text-sm font-medium text-slate-400">Fake Reviews</h3>
          </div>
          <p className="text-3xl font-bold text-rose-400">{stats.total_fake}</p>
        </div>
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-2">
            <Activity className="h-5 w-5 text-indigo-400" />
            <h3 className="text-sm font-medium text-slate-400">Avg Trust Score</h3>
          </div>
          <p className="text-3xl font-bold text-indigo-400">{stats.average_trust_score}%</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-8">
        <div className="glass-card p-6 md:col-span-1">
          <h3 className="text-lg font-bold mb-4">Detection Ratio</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="glass-card p-6 md:col-span-2">
          <h3 className="text-lg font-bold mb-4">Recent Predictions History</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="py-3 px-4 font-medium text-slate-400">Date</th>
                  <th className="py-3 px-4 font-medium text-slate-400">Text Snippet</th>
                  <th className="py-3 px-4 font-medium text-slate-400">Source</th>
                  <th className="py-3 px-4 font-medium text-slate-400">Prediction</th>
                  <th className="py-3 px-4 font-medium text-slate-400">Trust Score</th>
                </tr>
              </thead>
              <tbody>
                {stats.history.length > 0 ? (
                  stats.history.map((item) => (
                    <tr key={item.id} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                      <td className="py-3 px-4 text-sm whitespace-nowrap">
                        {new Date(item.created_at).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4 text-sm truncate max-w-[200px]" title={item.text}>
                        {item.text}
                      </td>
                      <td className="py-3 px-4 text-sm">
                        <span className="bg-slate-700 px-2 py-1 rounded text-xs uppercase">{item.source}</span>
                      </td>
                      <td className="py-3 px-4 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          item.prediction === 'Genuine' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                        }`}>
                          {item.prediction}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm font-medium">
                        {item.trust_score}%
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="py-8 text-center text-slate-500">
                      No prediction history available yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
