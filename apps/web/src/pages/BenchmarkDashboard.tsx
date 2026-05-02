import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, PieChart, Pie
} from 'recharts';
import { 
  Zap, 
  Database, 
  Cpu, 
  Activity,
  ArrowUpRight,
  TrendingDown,
  Clock,
  HardDrive,
  Brain,
  ChevronRight,
  Target,
  BarChart3,
  DollarSign
} from 'lucide-react';

const latencyData = [
  { name: 'Flat', p50: 12.5, p95: 18.2, p99: 25.4 },
  { name: 'IVF', p50: 4.2, p95: 8.5, p99: 12.1 },
  { name: 'HNSW', p50: 1.8, p95: 3.2, p99: 5.4 },
  { name: 'DiskANN', p50: 15.4, p95: 22.1, p99: 30.5 },
];

const KPI_CARDS = [
  { title: 'Avg Latency', value: '4.2ms', trend: '-0.5ms', color: 'violet', icon: Clock },
  { title: 'Throughput', value: '840 QPS', trend: '+12%', color: 'cyan', icon: Activity },
  { title: 'Dataset Size', value: '1.2M', trend: '+50K', color: 'violet', icon: Database },
  { title: 'Recall @10', value: '0.984', trend: '+0.002', color: 'cyan', icon: Target },
];

const BenchmarkDashboard = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Vector Database Performance Hub</h1>
          <p className="text-slate-400">Enterprise-grade performance profiling, cost analysis, and scalability testing for vector search engines.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all border border-slate-800">
            Export JSON Report
          </button>
          <button className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-lg shadow-violet-600/20">
            New Benchmark Run
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {KPI_CARDS.map((card) => (
          <div key={card.title} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative group hover:border-slate-700 transition-all">
            <div className="flex justify-between items-start">
              <div className={`p-2 bg-violet-600/10 rounded-lg`}>
                <card.icon className={`w-6 h-6 text-violet-400`} />
              </div>
              <div className={`text-xs font-medium ${card.color === 'cyan' ? 'text-cyan-400' : 'text-violet-400'}`}>
                {card.trend}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-slate-500 font-medium">{card.title}</p>
              <p className="text-3xl font-bold text-white mt-1">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Latency Comparison */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-6">Index Latency Comparison (ms)</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={latencyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: '#1e293b' }}
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                />
                <Bar dataKey="p50" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="P50 Latency" />
                <Bar dataKey="p95" fill="#06b6d4" radius={[4, 4, 0, 0]} name="P95 Latency" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cost vs Performance */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col">
          <h3 className="text-lg font-bold text-white mb-6">Cost-Efficiency Scoring</h3>
          <div className="flex-1 space-y-6">
            {[
              { label: 'HNSW (Memory-Intensive)', score: 92, color: 'bg-violet-500', efficiency: 'EXCELLENT' },
              { label: 'IVF (Balanced)', score: 78, color: 'bg-cyan-500', efficiency: 'GOOD' },
              { label: 'Flat (Compute-Intensive)', score: 34, color: 'bg-slate-500', efficiency: 'POOR' },
              { label: 'DiskANN (Optimized)', score: 85, color: 'bg-violet-500', efficiency: 'HIGH' },
            ].map((node) => (
              <div key={node.label} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300 font-medium">{node.label}</span>
                  <span className="text-slate-400 font-bold">{node.efficiency}</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full ${node.color}`} style={{ width: `${node.score}%` }}></div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-violet-500/10 border border-violet-500/20 rounded-xl flex gap-3">
            <DollarSign className="text-violet-400 shrink-0" size={18} />
            <p className="text-xs text-slate-400">Projected Savings: <span className="text-violet-400 font-bold">35% reduction</span> in compute cost by switching to <span className="text-cyan-400 font-bold">Quantized HNSW</span> index.</p>
          </div>
        </div>
      </div>

      {/* Benchmark Results Grid */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Latest Performance Runs</h3>
          <button className="text-violet-400 hover:text-violet-300 text-sm font-medium">View Result Archive</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">Engine / Config</th>
                <th className="px-6 py-4 font-semibold">Recall @10</th>
                <th className="px-6 py-4 font-semibold">Throughput</th>
                <th className="px-6 py-4 font-semibold">Build Time</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {[
                { name: 'HNSW-M32-EF400', recall: '0.998', tput: '1,240 QPS', build: '14m 22s', status: 'COMPLETED' },
                { name: 'IVF-SQ8-2048', recall: '0.965', tput: '4,500 QPS', build: '2m 15s', status: 'COMPLETED' },
                { name: 'Flat-L2-BF', recall: '1.000', tput: '12 QPS', build: '0s', status: 'STABLE' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-800/50 transition-all group">
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-slate-200">{row.name}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-cyan-400 font-bold">{row.recall}</td>
                  <td className="px-6 py-4 text-sm text-slate-300">{row.tput}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{row.build}</td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded border ${
                      row.status === 'COMPLETED' ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10' : 
                      'text-violet-400 border-violet-500/20 bg-violet-500/10'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-violet-400 hover:text-violet-300 text-xs font-bold uppercase tracking-wider">
                      Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BenchmarkDashboard;
