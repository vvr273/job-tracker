import { useState, useEffect } from 'react';
import api from '../services/api';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import {
  Briefcase, CheckCircle2, Clock, XCircle, FileText, Calendar, Loader2
} from 'lucide-react';
import { toast } from 'react-toastify';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#ef4444'];

const StatCard = ({ title, value, icon: Icon, colorClass }) => (
  <div className="bg-surface-dark border border-border-dark rounded-xl p-6 flex items-center gap-4">
    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClass}`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
    <div>
      <p className="text-sm font-medium text-slate-400">{title}</p>
      <h3 className="text-2xl font-bold text-white">{value}</h3>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [charts, setCharts] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsRes, chartsRes] = await Promise.all([
          api.get('/dashboard/stats'),
          api.get('/dashboard/charts')
        ]);

        setStats(statsRes.data);
        setCharts(chartsRes.data);
      } catch (error) {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
        <p className="text-slate-400">Track your job search progress and analytics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Total Applications"
          value={stats?.totalApplications || 0}
          icon={Briefcase}
          colorClass="bg-primary-500"
        />
        <StatCard
          title="Interviews"
          value={stats?.statuses?.Interview || 0}
          icon={Calendar}
          colorClass="bg-purple-500"
        />
        <StatCard
          title="Offers"
          value={stats?.statuses?.Offer || 0}
          icon={CheckCircle2}
          colorClass="bg-emerald-500"
        />
        <StatCard
          title="Rejected"
          value={stats?.statuses?.Rejected || 0}
          icon={XCircle}
          colorClass="bg-red-500"
        />
        <StatCard
          title="Pending Follow-ups"
          value={stats?.followUpsPending || 0}
          icon={Clock}
          colorClass="bg-amber-500"
        />
        <StatCard
          title="Saved/Applied"
          value={(stats?.statuses?.Saved || 0) + (stats?.statuses?.Applied || 0)}
          icon={FileText}
          colorClass="bg-blue-400"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Applications Chart */}
        <div className="bg-surface-dark border border-border-dark rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Applications per Month</h3>
          <div className="h-80">
            {charts?.monthlyData?.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={charts.monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                  <RechartsTooltip
                    cursor={{ fill: '#334155' }}
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#f8fafc' }}
                  />
                  <Bar dataKey="applications" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-slate-500">
                No data available yet
              </div>
            )}
          </div>
        </div>

        {/* Status Distribution Chart */}
        <div className="bg-surface-dark border border-border-dark rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Applications by Status</h3>
          <div className="h-80">
            {charts?.statusData?.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={charts.statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={110}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {charts.statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#f8fafc' }}
                    itemStyle={{ color: '#e2e8f0' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-slate-500">
                No data available yet
              </div>
            )}

            {/* Custom Legend */}
            {charts?.statusData?.length > 0 && (
              <div className="flex flex-wrap justify-center gap-4 mt-4">
                {charts.statusData.map((entry, index) => (
                  <div key={entry.name} className="flex items-center gap-2 text-sm text-slate-300">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                    {entry.name} ({entry.value})
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
